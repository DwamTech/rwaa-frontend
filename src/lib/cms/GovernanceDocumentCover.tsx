"use client";

import { useState } from "react";
import styles from "./GovernanceBlocks.module.css";

export default function GovernanceDocumentCover({
  cover,
}: {
  cover: string | null;
}) {
  const [failed, setFailed] = useState(false);
  const source = failed ? null : cover;

  return (
    <img
      src={source ?? "/governance-document.webp"}
      className={styles.documentCover}
      width={280}
      height={280}
      alt=""
      loading="lazy"
      decoding="async"
      ref={
        source
          ? (image) => {
              if (image?.complete && image.naturalWidth === 0) setFailed(true);
            }
          : undefined
      }
      onError={source ? () => setFailed(true) : undefined}
    />
  );
}
