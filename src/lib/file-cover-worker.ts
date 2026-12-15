import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { cmsRequest } from "@/lib/cms/api";
import type { List, PublishedFile } from "@/lib/cms/content";
import {
  coverCandidate, maxCoverBytes, maxPdfBytes, readCover, recheckInterval, writeCover,
} from "@/lib/file-covers";

let started = false;
let nextPage = 2;

async function downloadPdf(source: string, expectedSize: number) {
  const response = await fetch(source, {
    signal: AbortSignal.timeout(15_000), cache: "no-store", redirect: "error", credentials: "omit",
  });
  if (!response.ok || !response.body || response.headers.get("content-type")?.split(";")[0] !== "application/pdf"
    || Number(response.headers.get("content-length")) !== expectedSize) {
    await response.body?.cancel();
    throw new Error("Invalid PDF response");
  }
  const chunks: Buffer[] = [];
  let size = 0;
  const reader = response.body.getReader();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > expectedSize || size > maxPdfBytes) throw new Error("PDF exceeds expected size");
      chunks.push(Buffer.from(value));
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  if (size !== expectedSize) throw new Error("Incomplete PDF response");
  return Buffer.concat(chunks, size);
}

function renderCover(pdf: Buffer): Promise<Buffer | null> {
  const root = process.cwd();
  const script = path.join(root, "scripts", "render-file-cover.mjs");
  return new Promise((resolve) => {
    const nodeArgs = [
      "--disable-wasm-trap-handler", "--permission", "--allow-addons", `--allow-fs-read=${script}`, `--allow-fs-read=${path.join(root, "node_modules")}`,
      "--max-old-space-size=192", script,
    ];
    const renderer = spawn("/usr/bin/unshare", [
      "--user", "--map-current-user", "--net", "--",
      "/usr/bin/prlimit", "--as=6000000000", "--cpu=16", "--core=0", "--",
      process.execPath, ...nodeArgs,
    ], { stdio: ["pipe", "pipe", "ignore"], env: { NODE_ENV: "production", PATH: "/usr/bin:/bin" } });
    const timeout = setTimeout(() => renderer.kill("SIGKILL"), 18_000);
    const chunks: Buffer[] = [];
    let size = 0;
    renderer.stdout.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size <= maxCoverBytes) chunks.push(chunk);
      else renderer.kill("SIGKILL");
    });
    renderer.stdin.on("error", () => {});
    renderer.on("error", () => {
      clearTimeout(timeout);
      resolve(null);
    });
    renderer.on("close", (code) => {
      clearTimeout(timeout);
      const bytes = Buffer.concat(chunks);
      resolve(code === 0 && size <= maxCoverBytes && bytes.toString("ascii", 0, 4) === "RIFF"
        && bytes.toString("ascii", 8, 12) === "WEBP" ? bytes : null);
    });
    renderer.stdin.end(pdf);
  });
}

async function refresh(file: PublishedFile) {
  const candidate = coverCandidate(file);
  if (!candidate) return false;
  const previous = await readCover(file.id);
  const now = Date.now();
  if (previous?.key === candidate.key && now - previous.checkedAt < (previous.digest ? recheckInterval : 60_000)) {
    return false;
  }

  try {
    const pdf = await downloadPdf(candidate.source, file.size);
    const digest = createHash("sha256").update(pdf).digest("hex");
    const { data: current } = await cmsRequest<{ data: PublishedFile }>(`/api/public/files/${file.id}`);
    if (coverCandidate(current)?.key !== candidate.key) return true;
    if (previous?.digest === digest) {
      await writeCover(file.id, { ...previous, key: candidate.key, checkedAt: now }, previous);
      return true;
    }
    const image = await renderCover(pdf);
    const revision = image ? createHash("sha256").update(image).digest("hex") : null;
    await writeCover(file.id, { key: candidate.key, digest, revision, checkedAt: now }, previous, image ?? undefined);
  } catch {
    if (previous?.revision && previous.key === candidate.key) return true;
    await writeCover(file.id, { key: candidate.key, digest: null, revision: null, checkedAt: now }, previous);
  }
  return true;
}

async function scanPublishedFiles() {
  const list = (page: number) => cmsRequest<List<PublishedFile>>(`/api/public/files?per_page=24&page=${page}`);
  const first = await list(1);
  const last = first.meta?.last_page ?? 1;
  const currentPage = nextPage <= last ? nextPage : 1;
  const entries = currentPage > 1 ? [...(await list(currentPage)).data, ...first.data] : first.data;
  nextPage = currentPage + 1;
  let attempted = 0;
  for (const file of entries) {
    if (await refresh(file)) attempted++;
    if (attempted >= 2) break;
  }
}

export function startFileCoverWorker() {
  if (started) return;
  started = true;
  async function run() {
    try {
      await scanPublishedFiles();
    } catch {
      // CMS unavailability or a read-only cache never changes public page or upload behavior.
    } finally {
      setTimeout(run, 30_000).unref();
    }
  }
  setTimeout(run, 1000).unref();
}
