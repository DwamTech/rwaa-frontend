import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { cmsMedia } from "@/lib/cms/api";
import type { PublishedFile } from "@/lib/cms/content";

export const fileIdPattern = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const digestPattern = /^[a-f0-9]{64}$/;
export const maxPdfBytes = 50 * 1024 * 1024;
export const maxCoverBytes = 64 * 1024;
export const recheckInterval = 15 * 60_000;

export type FileCover = {
  key: string;
  digest: string | null;
  revision: string | null;
  checkedAt: number;
};

function directory() {
  return path.resolve(process.cwd(), ".release-cache", "file-covers");
}

export function coverCandidate(file: PublishedFile) {
  if (!fileIdPattern.test(file.id) || file.extension !== "pdf" || file.cover_url || !file.published_at
    || !Number.isSafeInteger(file.size) || file.size <= 0 || file.size > maxPdfBytes) return null;
  const source = cmsMedia(file.preview_url);
  if (!source || file.preview_url !== `/api/public/files/${file.id}/download?preview=1`) return null;
  const key = createHash("sha256")
    .update(JSON.stringify([file.id, file.size, file.title, file.published_at, source]))
    .digest("hex");
  return { key, source };
}

export async function readCover(id: string): Promise<FileCover | null> {
  if (!fileIdPattern.test(id)) return null;
  try {
    const record = JSON.parse(await readFile(path.join(directory(), `${id}.json`), "utf8")) as FileCover;
    if (typeof record.key !== "string" || !digestPattern.test(record.key) || !Number.isFinite(record.checkedAt)
      || (record.digest !== null && (typeof record.digest !== "string" || !digestPattern.test(record.digest)))
      || (record.revision !== null && (typeof record.revision !== "string" || !digestPattern.test(record.revision)))) return null;
    return record;
  } catch {
    return null;
  }
}

export async function availableCover(file: PublishedFile) {
  const candidate = coverCandidate(file);
  if (!candidate) return null;
  const record = await readCover(file.id);
  return record?.key === candidate.key && record.revision
    && Date.now() - record.checkedAt < recheckInterval * 2 ? record.revision : null;
}

function imagePath(id: string, revision: string) {
  return path.join(directory(), `${id}-${revision}.webp`);
}

export function loadCover(id: string, revision: string) {
  return readFile(imagePath(id, revision));
}

async function atomicWrite(target: string, data: string | Buffer) {
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await writeFile(temp, data, { mode: 0o600, flag: "wx" });
    await rename(temp, target);
  } finally {
    await rm(temp, { force: true }).catch(() => {});
  }
}

export async function writeCover(id: string, record: FileCover, previous: FileCover | null, image?: Buffer) {
  await mkdir(directory(), { mode: 0o700, recursive: true });
  if (record.revision && image) await atomicWrite(imagePath(id, record.revision), image);
  await atomicWrite(path.join(directory(), `${id}.json`), JSON.stringify(record));
  if (previous?.revision && previous.revision !== record.revision) {
    await rm(imagePath(id, previous.revision), { force: true }).catch(() => {});
  }
}
