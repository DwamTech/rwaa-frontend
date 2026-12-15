"use client";

import { useState } from "react";
import styles from "./files.module.css";

export function FileCoverImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <img className={styles.cover} src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}
