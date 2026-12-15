import { cp, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const manifest = require.resolve("pdfjs-dist/package.json");
const { version } = require(manifest);
const source = dirname(manifest);
const destination = new URL(`../public/pdf-viewer/${version}/`, import.meta.url);
await mkdir(destination, { recursive: true });

for (const folder of ["cmaps", "iccs", "standard_fonts", "wasm"]) {
  await cp(join(source, folder), new URL(folder, destination), { recursive: true });
}
await cp(join(source, "legacy/build/pdf.worker.min.mjs"), new URL("pdf.worker.min.mjs", destination));
await cp(join(source, "LICENSE"), new URL("LICENSE", destination));
