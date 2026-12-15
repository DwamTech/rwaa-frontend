import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { cmsMedia } from "@/lib/cms/api";
import { fileDetail } from "@/lib/cms/content";
import { CmsNotice } from "@/lib/cms/views";
import { availableCover, fileIdPattern } from "@/lib/file-covers";
import { fileSize } from "../file-cards";
import { PdfViewer } from "../pdf-viewer";
import styles from "../files.module.css";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!fileIdPattern.test(id)) return {};
  const state = await fileDetail(id);
  return state.status === "ready"
    ? { title: state.data.data.title, description: state.data.data.description ?? undefined }
    : { robots: { index: false } };
}

export default async function FilePage({ params }: Props) {
  const { id } = await params;
  if (!fileIdPattern.test(id)) notFound();
  const state = await fileDetail(id);
  if (state.status === "disabled" || state.status === "missing") notFound();
  const file = state.status === "ready" ? state.data.data : undefined;
  const download = cmsMedia(file?.download_url);
  const preview = file?.preview_url ? `/files/${id}/preview/` : null;
  const cover = cmsMedia(file?.cover_url);
  const revision = file && preview && !cover ? await availableCover(file) : null;
  const previewCover = cover ?? (revision ? `/files/${id}/cover/?v=${revision}` : undefined);

  return <main className={`inner-page ${styles.detailPage}`}>
    <FloatingHeader />
    <header className="inner-hero books-inner-hero">
      <div className="section-shell inner-hero-content">
        <a href="/files/" className="inner-eyebrow">العودة إلى الملفات</a>
        <h1>{file?.title ?? "تفاصيل الملف"}</h1>
      </div>
    </header>
    <section className="inner-content">
      <div className="section-shell">
        {file ? <article className={styles.detail}>
          <div className={styles.detailHead}>
            <div className={styles.detailCopy}>
              <div className={styles.detailMeta}>
                <span className={styles.type} dir="ltr">{file.extension.toUpperCase()}</span>
                <span>{fileSize(file.size)}</span>
              </div>
              {file.description && <p className={styles.description}>{file.description}</p>}
            </div>
            {download && <a className={styles.actionButton} href={download}>تحميل الملف</a>}
          </div>
          {preview ? <PdfViewer src={preview} title={file.title} cover={previewCover} />
            : cover ? <img className={styles.detailCover} src={cover} alt="" />
            : null}
        </article> : <CmsNotice state={state.status} />}
      </div>
    </section>
    <SiteFooter />
  </main>;
}
