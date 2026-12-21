import GovernanceImage from "@/components/GovernanceImage";
import VideoDetailPlayer from "@/components/VideoDetailPlayer";
import GovernanceDocumentCover from "./GovernanceDocumentCover";
import { cmsGovernanceCover, cmsMedia, externalLink } from "./api";
import type { Block } from "./content";
import { CmsNotice } from "./views";
import { isVideoFile, videoEmbed } from "./video-source";
import styles from "./GovernanceBlocks.module.css";

function GovernanceBlock({ block }: { block: Block }) {
  const { type, title, body, caption } = block;
  const url = cmsMedia(block.url);
  const link = externalLink(block.link);

  if (type === "book") {
    const name = title || "كتاب أو وثيقة";
    const pdf = url && /\.pdf$/i.test(new URL(url).pathname);
    const cover = cmsGovernanceCover(block.cover_url);
    const illustration = <GovernanceDocumentCover key={cover ?? ""} cover={cover} />;
    return <article className={`${styles.panel} ${styles.document}`}>
      <div className={styles.documentVisual}>
        {url ? <a href={url} target="_blank" rel="noreferrer" aria-label={`فتح ${name}`}>{illustration}</a> : illustration}
      </div>
      <div className={styles.documentDetails}>
        <h2>{name}</h2>
        {body && <p className={styles.copy}>{body}</p>}
        {caption && <p className={styles.caption}>{caption}</p>}
        <div className={styles.actions}>
          {url ? <a href={url} target="_blank" rel="noreferrer" className="button button-primary">{pdf ? "قراءة ملف PDF" : "فتح المستند"}</a>
            : <p className={styles.caption}>الملف غير متاح للعرض حاليًا.</p>}
          {link && <a href={link} target="_blank" rel="noreferrer" className="text-link">رابط إضافي</a>}
        </div>
      </div>
    </article>;
  }

  if (type === "section-heading") return title ? <h2 className={styles.sectionHeading}>{title}</h2> : null;

  const embed = type === "video" && url ? videoEmbed(url) : undefined;
  const video = type === "video" && url && isVideoFile(url) ? url : undefined;
  return <article className={`${styles.panel} ${styles.content}`}>
    {title && <h2>{title}</h2>}
    {body && <p className={styles.copy}>{body}</p>}
    {type === "image" && (url
      ? <GovernanceImage key={url} src={url} title={title} caption={caption} link={link} />
      : <p className={styles.caption}>الصورة غير متاحة للعرض حاليًا.</p>)}
    {type === "video" && (embed || video
      ? <VideoDetailPlayer title={title || "فيديو الحوكمة"} poster={cmsMedia(block.cover_url) ?? undefined} src={video} embedUrl={embed} autoOpenFromHash={false} />
      : url ? <a href={url} target="_blank" rel="noreferrer" className="button button-outline">مشاهدة الفيديو</a>
        : <p className={styles.caption}>الفيديو غير متاح للمشاهدة حاليًا.</p>)}
    {caption && (type !== "image" || !url) && <p className={styles.caption}>{caption}</p>}
    {type === "video" && embed && url && <a href={url} target="_blank" rel="noreferrer" className="text-link">المشاهدة على الموقع الأصلي</a>}
    {link && (type !== "image" || !url) && <a href={link} target="_blank" rel="noreferrer" className="text-link">رابط إضافي</a>}
  </article>;
}

export default function GovernanceBlocks({ blocks }: { blocks: Block[] }) {
  if (!blocks.length) return <CmsNotice state="ready" />;
  return <div className={styles.blocks}>
    {blocks.map((block, index) => <GovernanceBlock block={block} key={index} />)}
  </div>;
}
