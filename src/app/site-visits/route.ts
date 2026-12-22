import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

// The standalone server runs from .next/standalone, which every build replaces,
// so the default location climbs back to the project folder.
const projectRoot = process.cwd().replace(/[\\/]\.next[\\/]standalone$/, "");

function counterFile() {
  return process.env.VISITOR_COUNTER_FILE || path.join(/* turbopackIgnore: true */ projectRoot, ".data", "visitors.txt");
}

async function increment() {
  const file = counterFile();
  let stored = "0";
  try {
    stored = (await readFile(file, "utf8")).trim();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  // Refuse to overwrite a damaged file rather than silently restarting from zero.
  const current = Number(stored);
  if (!/^[0-9]+$/.test(stored) || !Number.isSafeInteger(current) || current >= Number.MAX_SAFE_INTEGER) {
    throw new Error("Visitor counter file does not contain an incrementable integer");
  }
  const next = current + 1;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(`${file}.tmp`, String(next), "utf8");
  await rename(`${file}.tmp`, file);
  return next;
}

// Updates are chained so that simultaneous visits are not lost.
let queue: Promise<unknown> = Promise.resolve();

export async function POST() {
  const result = queue.then(increment);
  queue = result.catch(() => undefined);
  try {
    return Response.json({ count: await result }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Visitor counter failed", error);
    return Response.json({ count: null }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
