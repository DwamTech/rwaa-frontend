import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import NewsCards from "@/components/NewsCards";
import VideoDetailPlayer from "@/components/VideoDetailPlayer";
import { cmsMedia } from "./api";
import { activityDetail, newsDetail, sectionDetail, videoPresentation, type Video } from "./content";
import { visualPlayback } from "./video-source";
import { Blocks, CmsNotice } from "./views";
import GovernanceBlocks from "./GovernanceBlocks";
import type { ReactNode } from "react";

export function DetailLayout({ title, description, back, className, children }: { title: string; description?: string | null; back?: string; className?: string; children: ReactNode }) {
  return <main className={className ? `inner-page ${className}` : "inner-page"}><FloatingHeader />
    <section className="inner-hero"><div className="section-shell inner-hero-content">
      {back && <a className="text-link" href={back}>العودة إلى القائمة</a>}
      <h1>{title}</h1>{description && <p>{description}</p>}
    </div></section>
    <section className="inner-content"><div className="section-shell">{children}</div></section><SiteFooter />
  </main>;
}

export function VisualDetail({ video, related }: { video: Video; related: Video[] }) {
  const presentation = videoPresentation(video);
  const { source, poster, embed, file } = visualPlayback(video);
  return <DetailLayout className="video-detail-page" title={presentation.title} description={presentation.description} back="/videos/">
    {embed || file ? <VideoDetailPlayer title={presentation.title} poster={poster} embedUrl={embed} src={file} />
      : source ? <a className="text-link" href={source} target="_blank" rel="noreferrer">مشاهدة الفيديو</a>
        : <CmsNotice state="ready" empty="لا يتوفر مصدر مشاهدة." />}
    {related.length > 0 && <nav className="video-related" aria-label="مرئيات ذات صلة">
      <h2 className="video-related-heading">مرئيات ذات صلة</h2>
      <div className="inner-card-grid video-related-grid">{related.map((item) => {
        const thumbnail = cmsMedia(item.thumbnail);
        return <a className="inner-card video-related-card" key={item.id} href={`/videos/${item.id}/`}>
          <div className="video-related-thumb" aria-hidden="true">
            {thumbnail && <img src={thumbnail} alt="" loading="lazy" decoding="async" />}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m9 6 10 6-10 6z" /></svg>
          </div>
              <strong className="video-related-title">{videoPresentation(item).title}</strong>
          <svg className="video-related-arrow" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m14 6-6 6 6 6" /></svg>
        </a>;
      })}</div>
    </nav>}
  </DetailLayout>;
}

export async function SectionDetail({ slug, kind }: { slug: string; kind: "governance" | "programs" | "publications" }) {
  const state = await sectionDetail(kind, slug);
  if (state.status === "missing" || state.status === "disabled") notFound();
  if (state.status !== "ready") return <DetailLayout title="المحتوى"><CmsNotice state={state.status} /></DetailLayout>;
  const page = state.data.data;
  return <DetailLayout title={page.title} description={page.description} back={kind === "publications" ? "/books/" : `/${kind}/`}>
    {kind === "governance" ? <GovernanceBlocks blocks={page.blocks} /> : <Blocks blocks={page.blocks} />}
  </DetailLayout>;
}

export async function EditorialDetail({ slug, activity = false }: { slug: string; activity?: boolean }) {
  const state = await (activity ? activityDetail(slug) : newsDetail(slug));
  if (state.status === "missing" || state.status === "disabled") notFound();
  if (state.status !== "ready") return <DetailLayout title="المحتوى"><CmsNotice state={state.status} /></DetailLayout>;
  const { data: item, related_articles: related } = state.data;
  const cover = cmsMedia(item.featured_image_url);
  const media = (item.media ?? []).flatMap((entry) => {
    const url = cmsMedia(entry.url);
    return url ? [{ ...entry, url }] : [];
  });
  const hasBody = Boolean(item.content?.trim() || media.length);
  const back = activity ? "/programs/" : "/news/";
  return <main className="news-detail-page"><FloatingHeader />
    <header className="news-detail-hero"><div className="section-shell">
      <a className="news-detail-back" href={back}>العودة إلى القائمة</a>
      <span className="news-detail-category">{item.category}</span><h1>{item.title}</h1>
      <p>{item.excerpt}</p><span className="news-detail-date">{item.date_label}</span>
    </div></header>
    <div className="news-detail-content section-shell">
      {(cover || hasBody) && (
        <article className={cover && hasBody ? "news-detail-article news-detail-article--split" : "news-detail-article"}>
          {cover && <figure className="news-detail-cover"><img src={cover} alt={item.title} /></figure>}
          {hasBody && <div className="news-detail-body">
            {/* The site-articles controller returns HTML sanitized by ArticleContentSanitizer. */}
            {item.content && <div dangerouslySetInnerHTML={{ __html: item.content }} />}
            {media.map((entry) => entry.type === "gallery_image"
              ? <img key={entry.id} src={entry.url} alt={entry.original_name ?? ""} loading="lazy" />
              : <a key={entry.id} href={entry.url} target="_blank" rel="noreferrer">{entry.original_name ?? "عرض المرفق"}</a>)}
          </div>}
        </article>
      )}
      {related.length > 0 && (activity ? <nav aria-label="أنشطة ذات صلة">
        {related.map((row) => <a className="text-link" key={row.slug} href={`/activities/${encodeURIComponent(row.slug)}/`}>{row.title}</a>)}
      </nav> : <section className="news-detail-related" aria-labelledby="related-news-title">
        <h2 id="related-news-title">أخبار مقترحة</h2>
        <NewsCards items={related} />
      </section>)}
    </div><SiteFooter />
  </main>;
}
