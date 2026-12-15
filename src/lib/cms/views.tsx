import { cmsMedia, externalLink } from "./api";
import type { Block, Pagination, State } from "./content";

export function CmsNotice({ state, empty = "لا يتوفر محتوى منشور حاليًا." }: { state: State<unknown>["status"]; empty?: string }) {
  const message = state === "disabled" ? "هذا القسم غير متاح حاليًا."
    : state === "missing" ? "لم نعثر على المحتوى المطلوب."
    : state === "error" ? "تعذّر تحميل المحتوى. يرجى إعادة المحاولة." : empty;
  return <p role="status" className="inner-empty">{message}</p>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  if (!blocks.length) return <CmsNotice state="ready" />;
  return <div className="inner-card-grid">{blocks.map((block, index) => {
    const url = cmsMedia(block.url);
    const cover = cmsMedia(block.cover_url);
    const link = externalLink(block.link);
    return <article className="inner-card" key={index}>
      {block.title && <h2>{block.title}</h2>}
      {block.body && <p className="cms-copy">{block.body}</p>}
      {block.type === "image" && url && <img src={url} alt={block.caption ?? block.title ?? ""} loading="lazy" />}
      {block.type === "video" && url && <video src={url} controls playsInline preload="none" />}
      {block.type === "book" && url && <>
        {cover && <img src={cover} alt="" loading="lazy" />}
        <a className="text-link" href={url} target="_blank" rel="noreferrer">فتح الملف</a>
      </>}
      {block.caption && <p>{block.caption}</p>}
      {link && <a href={link} target="_blank" rel="noreferrer">رابط إضافي</a>}
    </article>;
  })}</div>;
}

export function MorePages({ base, pagination, category, pageKey = "page", categoryKey = "category", fragment = "" }: { base: string; pagination?: Pagination; category?: string; pageKey?: string; categoryKey?: string; fragment?: string }) {
  if (!pagination || pagination.last_page <= 1) return null;
  const href = (page: number) => base + "?" + new URLSearchParams({ [pageKey]: String(page), ...(category ? { [categoryKey]: category } : {}) }) + fragment;
  return <nav className="cms-pagination" aria-label="صفحات النتائج">
    {pagination.current_page > 1 && <a className="button button-outline" href={href(pagination.current_page - 1)}>السابق</a>}
    <span>{pagination.current_page} / {pagination.last_page}</span>
    {pagination.current_page < pagination.last_page && <a className="button button-outline" href={href(pagination.current_page + 1)}>التالي</a>}
  </nav>;
}

type PageData = Record<string, unknown>;

function record(input: unknown): PageData {
  return input !== null && typeof input === "object" && !Array.isArray(input) ? input as PageData : {};
}

function text(input: unknown) {
  return typeof input === "string" ? input : undefined;
}

function PageAction({ action }: { action: unknown }) {
  const { url, label } = record(action);
  const href = text(url);
  const safe = href && (/^\/(?![\/\\])[^\\\s]*$|^#[\w-]+$/.test(href) ? href : externalLink(href));
  return safe && text(label) ? <a className="text-link" href={safe}>{text(label)}</a> : null;
}

export function PublishedContent({ page }: { page: import("./content").PublishedPage }) {
  const sections = page.content.sections;
  if (!sections.length) return <CmsNotice state="ready" />;
  const asset = (value: unknown) => {
    const id = record(value).media_id;
    return typeof id === "number" ? page.media[String(id)] : undefined;
  };
  const image = (value: unknown) => {
    const media = asset(value);
    const url = media?.type === "image" ? cmsMedia(media.url) : null;
    return url && <img src={url} loading="lazy" alt={text(record(value).alt) ?? media?.name ?? ""} />;
  };
  return <div className="inner-card-grid">{sections.map(({ id, type, data }) => {
    const media = asset(data.video ?? data.audio);
    const source = cmsMedia(media?.url);
    const poster = cmsMedia(asset(data.poster)?.url) ?? undefined;
    const items = Array.isArray(data.items) ? data.items.map(record) : [];
    return <article key={id} className="inner-card">
      {text(data.title) && <h2>{text(data.title)}</h2>}
      {text(data.description) && <p>{text(data.description)}</p>}
      {/* Published page HTML and FAQ answers are sanitized by PagesRichContentSanitizer. */}
      {text(data.html) && <div dangerouslySetInnerHTML={{ __html: text(data.html)! }} />}
      {image(data.image)}
      {source && type === "video" && <video controls playsInline src={source} poster={poster} preload="none" />}
      {source && type === "audio" && <audio controls src={source} preload="none" />}
      {text(data.caption) && <p>{text(data.caption)}</p>}
      {(type === "gallery" || type === "cards" || type === "statistics" || type === "downloads" || type === "faq") &&
        <div className="inner-card-grid">{items.map((item, index) => {
          const key = text(item.id) ?? index;
          if (type === "gallery") return <figure key={key}>{image(item)}{text(item.caption) && <figcaption>{text(item.caption)}</figcaption>}</figure>;
          if (type === "faq") return <details key={key}><summary>{text(item.question)}</summary>
            {text(item.answer) && <div dangerouslySetInnerHTML={{ __html: text(item.answer)! }} />}</details>;
          const url = type === "downloads" ? cmsMedia(asset(item)?.url) : null;
          return <div className="inner-card" key={key}>
            {type === "cards" && image(item.image)}
            {text(item.title) && <h3>{text(item.title)}</h3>}
            {url && <a href={url} target="_blank" rel="noreferrer">{text(item.label) ?? "فتح الملف"}</a>}
            {type === "statistics" && <><strong>{text(item.value) ?? (typeof item.value === "number" ? item.value : "")}</strong><span>{text(item.label)}</span></>}
            {text(item.description) && <p>{text(item.description)}</p>}
            <PageAction action={item.action} />
          </div>;
        })}</div>}
      <PageAction action={data.primary_action} />
      <PageAction action={data.secondary_action} />
    </article>;
  })}</div>;
}
