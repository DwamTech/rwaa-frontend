"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./ProgramsPage.module.css";

type ProgramImageViewerProps = {
  number: number;
  title: string;
  photo: boolean;
};

export default function ProgramImageViewer({ number, title, photo }: ProgramImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = `/programs/program-${String(number).padStart(2, "0")}.webp`;
  const titleId = `program-image-title-${number}`;

  return <>
    <button
      className={`${styles.cardVisual} ${photo ? styles.cardVisualPhoto : styles.cardVisualPoster}`}
      type="button"
      aria-label={`عرض صورة برنامج ${title}`}
      onClick={() => dialogRef.current?.showModal()}
    >
      {photo && <Image className={styles.photoBackdrop} src={src} alt="" aria-hidden="true" fill sizes="190px" />}
      <Image src={src} alt="" fill sizes="(max-width: 570px) 90vw, 190px" />
      <span className={styles.viewImageHint} aria-hidden="true">عرض الصورة</span>
    </button>
    <dialog
      ref={dialogRef}
      className={styles.imageDialog}
      aria-labelledby={titleId}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <button className={styles.imageClose} type="button" aria-label="إغلاق الصورة" onClick={() => dialogRef.current?.close()}>×</button>
      <div className={styles.imageDialogFrame}><Image src={src} alt={`صورة برنامج ${title}`} fill sizes="(max-width: 760px) 92vw, 960px" /></div>
      <p id={titleId}>{title}</p>
    </dialog>
  </>;
}
