"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const fileUrl = "/documents/governance-2025.pdf";

export default function GovernancePdfDownload() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const frameRef = useRef(0);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => {
    controllerRef.current?.abort();
    cancelAnimationFrame(frameRef.current);
    if (resetRef.current) clearTimeout(resetRef.current);
  }, []);

  const resetLater = () => {
    resetRef.current = setTimeout(() => {
      setStatus("idle");
      setProgress(0);
    }, 1800);
  };

  const download = async () => {
    if (status !== "idle") return;
    setStatus("loading");
    setProgress(0);

    const controller = new AbortController();
    controllerRef.current = controller;
    let receivedPercent = 0;
    let finished = false;
    let file: Blob | null = null;
    const start = performance.now();
    const minimumDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1300;

    const paint = (now: number) => {
      const elapsed = minimumDuration ? Math.min((now - start) / minimumDuration, 1) : 1;
      const displayLimit = Math.floor(100 * (1 - (1 - elapsed) ** 2));
      const displayed = Math.min(receivedPercent, displayLimit);
      setProgress(displayed);

      if (finished && displayed === 100 && file) {
        const objectUrl = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = "rawaa-governance-2025.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
        setStatus("done");
        resetLater();
        return;
      }
      frameRef.current = requestAnimationFrame(paint);
    };
    frameRef.current = requestAnimationFrame(paint);

    try {
      const response = await fetch(fileUrl, { signal: controller.signal });
      if (!response.ok) throw new Error("Could not download the governance report");
      const total = Number(response.headers.get("content-length")) || 0;
      if (response.body) {
        const reader = response.body.getReader();
        const chunks: ArrayBuffer[] = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = new ArrayBuffer(value.byteLength);
          new Uint8Array(chunk).set(value);
          chunks.push(chunk);
          received += value.byteLength;
          receivedPercent = total ? Math.min(99, Math.floor(received / total * 100)) : Math.min(95, receivedPercent + 10);
        }
        file = new Blob(chunks, { type: "application/pdf" });
      } else {
        file = await response.blob();
      }
      receivedPercent = 100;
      finished = true;
    } catch (error) {
      if (controller.signal.aborted) return;
      cancelAnimationFrame(frameRef.current);
      setStatus("error");
      resetLater();
      console.error("Governance PDF download failed", error);
    }
  };

  return <button className={`governance-download-button is-${status}`} type="button" onClick={download} aria-disabled={status !== "idle"} aria-label={status === "loading" ? `جارٍ تحميل التقرير: ${progress}%` : status === "done" ? "اكتمل تحميل التقرير" : status === "error" ? "تعذر تحميل التقرير" : "تحميل تقرير درجة الحوكمة"}>
    {status === "loading" ? <span className="governance-download-ring" style={{ "--download-progress": `${progress}%` } as CSSProperties} aria-hidden="true"><span className="governance-download-ring-core">{progress}%</span></span> : <span>{status === "done" ? "تم" : status === "error" ? "تعذر التحميل" : "تحميل"}</span>}
  </button>;
}
