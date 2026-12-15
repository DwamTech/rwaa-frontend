"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BookDownloadButton.module.css";

type Status = "idle" | "loading" | "done" | "error" | "unavailable";

export default function BookDownloadButton({ file, fileName }: { file: string | null; fileName: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState<number | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    controllerRef.current?.abort();
    if (resetRef.current) clearTimeout(resetRef.current);
  }, []);

  function resetLater() {
    if (resetRef.current) clearTimeout(resetRef.current);
    resetRef.current = setTimeout(() => { setStatus("idle"); setProgress(null); }, 2800);
  }

  async function download() {
    if (status === "loading") return;
    if (!file) {
      setStatus("unavailable");
      resetLater();
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("loading");
    setProgress(null);

    try {
      const response = await fetch(file, { signal: controller.signal });
      if (!response.ok) throw new Error("Book file is unavailable");
      const total = Number(response.headers.get("content-length")) || 0;
      let blob: Blob;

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
          if (total) setProgress(Math.min(100, Math.round(received / total * 100)));
        }
        blob = new Blob(chunks, { type: "application/pdf" });
      } else {
        blob = await response.blob();
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setProgress(100);
      setStatus("done");
      resetLater();
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("Book download failed", error);
      setStatus("error");
      resetLater();
    }
  }

  const label = status === "loading" ? progress === null ? "جارٍ التحميل…" : `جارٍ التحميل ${progress}%`
    : status === "done" ? "تم التحميل"
      : status === "error" ? "تعذر التحميل"
        : status === "unavailable" ? "الملف غير متاح بعد" : "تحميل الكتاب";

  return <div className={styles.wrapper}>
    <button className={`${styles.button} ${styles[status]}`} type="button" onClick={download} disabled={status === "loading"}>
      <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3" /></svg></span>
      <span>{label}</span>
      {status === "loading" && <span className={styles.progress} style={{ width: `${progress ?? 35}%` }} aria-hidden="true" />}
    </button>
    <p className={styles.note} aria-live="polite">{status === "unavailable" ? "سيُفعّل التحميل عند نشر ملف PDF الخاص بهذا الكتاب." : status === "error" ? "حدث خطأ أثناء تحميل الملف. يُرجى إعادة المحاولة." : !file ? "ملف الكتاب لم يُنشر بعد." : "نسخة PDF للقراءة والاحتفاظ."}</p>
  </div>;
}
