import { createCanvas } from "@napi-rs/canvas";
import { getDocument, VerbosityLevel } from "pdfjs-dist/legacy/build/pdf.mjs";
import { fileURLToPath } from "node:url";

const asset = (directory) => fileURLToPath(new URL(`../node_modules/pdfjs-dist/${directory}/`, import.meta.url));

async function render() {
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > 50 * 1024 * 1024) throw new Error("PDF exceeds the upload limit");
    chunks.push(chunk);
  }
  const bytes = Buffer.concat(chunks);
  if (!bytes.subarray(0, 1024).includes("%PDF-")) throw new Error("Not a PDF");
  const task = getDocument({
    data: new Uint8Array(bytes),
    cMapUrl: asset("cmaps"),
    standardFontDataUrl: asset("standard_fonts"),
    iccUrl: asset("iccs"),
    wasmUrl: asset("wasm"),
    enableXfa: false,
    stopAtErrors: true,
    maxImageSize: 25_000_000,
    canvasMaxAreaInBytes: 64 * 1024 * 1024,
    verbosity: VerbosityLevel.ERRORS,
  });
  try {
    const document = await task.promise;
    const page = await document.getPage(1);
    const bounds = page.getViewport({ scale: 1 });
    if (bounds.width <= 0 || bounds.height <= 0) throw new Error("Invalid page bounds");
    const viewport = page.getViewport({ scale: Math.min(560 / bounds.width, 640 / bounds.height) });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({ canvas, viewport, annotationMode: 0, background: "#ffffff" }).promise;
    for (const quality of [80, 64, 48, 32]) {
      const image = canvas.toBuffer("image/webp", quality);
      if (image.byteLength <= 64 * 1024) {
        process.stdout.write(image);
        return;
      }
    }
    throw new Error("Cover exceeds the output limit");
  } finally {
    await task.destroy();
  }
}

render().catch(() => {
  process.exitCode = 1;
});
