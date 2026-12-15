import { cmsMedia } from "@/lib/cms/api";
import type { PublishedFile } from "@/lib/cms/content";
import { availableCover } from "@/lib/file-covers";
import { FileCoverImage } from "./file-cover-image";
import styles from "./files.module.css";

export function fileSize(size: number) {
  const formatter = new Intl.NumberFormat("ar-SA-u-nu-latn", { maximumFractionDigits: 1 });
  if (size < 1024) return formatter.format(size) + " بايت";
  const isMegabytes = size >= 1024 * 1024;
  return formatter.format(size / (isMegabytes ? 1024 * 1024 : 1024)) + (isMegabytes ? " م.ب" : " ك.ب");
}

function FileIcon() {
  return <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5h16l9 9v26a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
    <path d="M28 5v9h9M16 23h14m-14 6h14m-14 6h8" />
  </svg>;
}

export async function FileCards({ files, compact = false }: { files: PublishedFile[]; compact?: boolean }) {
  const covers = await Promise.all(files.map(async (file) => {
    const manual = cmsMedia(file.cover_url);
    if (manual) return manual;
    const revision = await availableCover(file);
    return revision ? `/files/${file.id}/cover/?v=${revision}` : null;
  }));

  return <ul className={`${styles.cards} ${compact ? styles.compact : ""}`}>
    {files.map((file, index) => {
      const cover = covers[index];
      return <li key={file.id} className={styles.card}>
        <a href={`/files/${file.id}/`} className={styles.cardLink}>
          <div className={styles.cardMedia} aria-hidden="true">
            <FileIcon />
            {cover && <FileCoverImage key={cover} src={cover} />}
          </div>
          <div className={styles.cardCopy}>
            <span className={styles.type} dir="ltr">{file.extension.toUpperCase()}</span>
            <h3>{file.title}</h3>
            {file.description && !compact && <p>{file.description}</p>}
            <div className={styles.cardMeta}>
              <span>{fileSize(file.size)}</span>
              <span className={styles.cardArrow} aria-hidden="true">←</span>
            </div>
          </div>
        </a>
      </li>;
    })}
  </ul>;
}
