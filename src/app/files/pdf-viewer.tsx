"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import styles from "./files.module.css";

type Pdf = { status: "loading" | "error" } | { status: "ready"; document: PDFDocumentProxy };
const loading: Pdf = { status: "loading" };

function usePdf(src: string | null) {
  const [result, setResult] = useState<{ src: string; state: Pdf }>();
  useEffect(() => {
    if (!src) return;
    let mounted = true;
    let task: PDFDocumentLoadingTask | undefined;

    function dispose() {
      if (task && !task.destroyed) void task.destroy().catch(() => {});
    }

    async function load(url: string) {
      try {
        const pdf = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (!mounted) return;
        const assets = `/pdf-viewer/${pdf.version}/`;
        pdf.GlobalWorkerOptions.workerSrc = assets + "pdf.worker.min.mjs";
        task = pdf.getDocument({
          url,
          withCredentials: false,
          cMapUrl: assets + "cmaps/",
          standardFontDataUrl: assets + "standard_fonts/",
          iccUrl: assets + "iccs/",
          wasmUrl: assets + "wasm/",
          enableXfa: false,
        });
        const pdfDocument = await task.promise;
        if (mounted) setResult({ src: url, state: { status: "ready", document: pdfDocument } });
      } catch {
        dispose();
        if (mounted) setResult({ src: url, state: { status: "error" } });
      }
    }

    void load(src);
    return () => {
      mounted = false;
      dispose();
    };
  }, [src]);

  return result?.src === src ? result.state : loading;
}

function PdfPage({ pdf, page, label }: {
  pdf: PDFDocumentProxy;
  page: number;
  label?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drawnPage, setDrawnPage] = useState(0);
  const [failedPage, setFailedPage] = useState(0);
  const ready = drawnPage === page && failedPage !== page;
  const failed = failedPage === page;

  useEffect(() => {
    let mounted = true;
    let render: RenderTask | undefined;

    async function draw() {
      try {
        const pdfPage = await pdf.getPage(page);
        if (!mounted) return;
        const bounds = pdfPage.getViewport({ scale: 1 });
        const width = 1440;
        const height = 1900;
        const viewport = pdfPage.getViewport({
          scale: Math.min(width / bounds.width, height / bounds.height),
        });
        const buffer = document.createElement("canvas");
        buffer.width = Math.max(1, Math.ceil(viewport.width));
        buffer.height = Math.max(1, Math.ceil(viewport.height));
        render = pdfPage.render({ canvas: buffer, viewport, annotationMode: 0 });
        await render.promise;
        const target = canvas.current;
        if (!mounted || !target) return;
        target.width = buffer.width;
        target.height = buffer.height;
        const ctx = target.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");
        ctx.drawImage(buffer, 0, 0);
        pdfPage.cleanup();
        setFailedPage(0);
        setDrawnPage(page);
      } catch {
        if (mounted) setFailedPage(page);
      }
    }

    void draw();
    return () => {
      mounted = false;
      render?.cancel();
    };
  }, [pdf, page]);

  return <>
    {!ready && (
      <p className={styles.viewerStatus} role="status">
        {failed ? "تعذّر عرض الصفحة. يمكنك تحميل الملف." : "جارٍ عرض الصفحة…"}
      </p>
    )}
    <canvas
      ref={canvas}
      hidden={!ready}
      className={styles.previewCanvas}
      data-pdf-page={ready ? page : undefined}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  </>;
}

export function PdfViewer({ src, title, cover }: { src: string; title: string; cover?: string }) {
  const state = usePdf(src);
  const [selectedPage, setSelectedPage] = useState(1);
  if (state.status !== "ready") return <>
    {cover && <img className={styles.detailCover} src={cover} alt="" />}
    <p className={styles.viewerStatus} role="status">
      {state.status === "error" ? "تعذّر عرض المعاينة. يمكنك تحميل الملف." : "جارٍ تجهيز المعاينة…"}
    </p>
  </>;
  const pages = state.document.numPages;
  const page = Math.min(selectedPage, pages);

  return <section className={styles.viewer} aria-label="معاينة المستند">
    {pages > 1 && (
      <nav className={styles.viewerControls} aria-label="صفحات المستند">
        <button type="button" onClick={() => setSelectedPage(page - 1)} disabled={page === 1}>السابق</button>
        <span role="status">صفحة {page} من {pages}</span>
        <button type="button" onClick={() => setSelectedPage(page + 1)} disabled={page === pages}>التالي</button>
      </nav>
    )}
    <div className={styles.paperStage} key={page}>
      <PdfPage pdf={state.document} page={page} label={`${title} — صفحة ${page}`} />
    </div>
  </section>;
}
