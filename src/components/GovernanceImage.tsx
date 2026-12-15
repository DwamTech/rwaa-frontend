"use client";

import { useRef, useState } from "react";
import styles from "@/lib/cms/GovernanceBlocks.module.css";

export default function GovernanceImage({ src, title, caption, link }: {
  src: string;
  title?: string | null;
  caption?: string | null;
  link: string | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [unavailable, setUnavailable] = useState(false);
  const label = title || caption || "صورة الحوكمة";
  const thumbnail = <img src={src} alt={caption || title || ""} loading="lazy" decoding="async" onError={() => setUnavailable(true)} />;

  return <figure className={styles.image}>
    {unavailable ? <>
      <p className={styles.caption}>تعذّر عرض الصورة.</p>
      {link && <a className="text-link" href={link} target="_blank" rel="noreferrer">فتح الرابط المرتبط بالصورة</a>}
    </> : link ? <a className={styles.imagePreview} href={link} target="_blank" rel="noreferrer" aria-label={`فتح الرابط المرتبط بـ ${label}`}>
      {thumbnail}<span>فتح الرابط</span>
    </a> : <>
      <button className={styles.imagePreview} type="button" onClick={() => dialog.current?.showModal()} aria-label={`تكبير ${label}`}>
        {thumbnail}<span>تكبير الصورة</span>
      </button>
      <dialog ref={dialog} className={styles.imageDialog} aria-label={label}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <button type="button" className={styles.imageClose} onClick={() => dialog.current?.close()} aria-label="إغلاق الصورة">×</button>
        <img src={src} alt={caption || title || ""} loading="lazy" decoding="async" />
        {caption && <p>{caption}</p>}
      </dialog>
    </>}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
