import { BookModel } from "@/components/BookShowcase";
import GovernanceImage from "@/components/GovernanceImage";
import VideoDetailPlayer from "@/components/VideoDetailPlayer";
import { cmsMedia, externalLink } from "./api";
import type { Block } from "./content";
import { CmsNotice } from "./views";
import { isVideoFile, videoEmbed } from "./video-source";
import styles from "./GovernanceBlocks.module.css";

function GovernanceBlock({ block, position }: { block: Block; position: number }) {
  const { type, title, body, caption } = block;
  const url = cmsMedia(block.url);
  const link = externalLink(block.link);
  const cover = cmsMedia(block.cover_url);

  if (type === "book") {
    const name = title || "كتاب أو وثيقة";
    const pdf = url && /\.pdf$/i.test(new URL(url).pathname);
    const model = <BookModel book={{ slug: `document-${position}`, number: position, title: name, cover, file: url }} />;
    return <article className={`${styles.panel} ${styles.document}`}>
      <div className={styles.bookDisplay}>
        {url ? <a href={url} target="_blank" rel="noreferrer" aria-label={`فتح ${name}`}>{model}</a> : model}
      </div>
      <div className={styles.bookDetails}>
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
      ? <VideoDetailPlayer title={title || "فيديو الحوكمة"} poster={cover ?? undefined} src={video} embedUrl={embed} autoOpenFromHash={false} />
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
    {blocks.map((block, index) => <GovernanceBlock block={block} position={index + 1} key={index} />)}
  </div>;
}
