import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { monitorPlaceholders, monitorPreviewVideo, videoPoster, videos } from "@/data/videos";

const slotNames = ["الأولى", "الثانية", "الثالثة"];

function getVideoPage(slug: string) {
  const video = videos.find((item) => item.slug === slug);
  const slotMatch = /^screen-([1-3])$/.exec(slug);
  if (!video && !slotMatch) return null;
  const slotIndex = slotMatch ? Number(slotMatch[1]) - 1 : -1;
  return { video, slotIndex, poster: video ? videoPoster(video) : monitorPlaceholders[slotIndex] };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [...monitorPlaceholders.map((_, index) => ({ videoSlug: `screen-${index + 1}` })), ...videos.map((video) => ({ videoSlug: video.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ videoSlug: string }> }): Promise<Metadata> {
  const { videoSlug } = await params;
  const page = getVideoPage(videoSlug);
  if (!page) return {};
  return {
    title: `${page.video?.title || "محتوى مرئي قيد الإعداد"} | جمعية رواء`,
    description: page.video?.description || "صفحة العرض المرئي لجمعية رواء للتنمية الأسرية.",
  };
}

export default async function VideoPage({ params }: { params: Promise<{ videoSlug: string }> }) {
  const { videoSlug } = await params;
  const page = getVideoPage(videoSlug);
  if (!page) notFound();
  const { video, slotIndex, poster } = page;

  return <main className="inner-page video-detail-page">
    <FloatingHeader />
    <section className="video-detail-hero">
      <div className="section-shell">
        <a className="video-detail-back" href="/videos/">المرئيات</a>
        <span className="video-detail-eyebrow">{video ? "من مكتبة رواء المرئية" : `الشاشة ${slotNames[slotIndex]}`}</span>
        <h1>{video?.title || "محتوى مرئي قيد الإعداد"}</h1>
        <p>{video?.description || "هذه المساحة مخصصة للفيديو الذي سيُنشر هنا لاحقًا."}</p>
      </div>
    </section>
    <section className="inner-content video-detail-content">
      <div className="section-shell">
        <div className="video-detail-player">
          {video?.kind === "youtube" ? <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            : video?.kind === "file" ? <video controls preload="metadata" poster={poster} src={video.src} aria-label={video.title} />
              : <video controls preload="metadata" poster={poster} src={monitorPreviewVideo} aria-label="فيديو العائلة في مرئيات رواء" />}
        </div>
        <a className="video-detail-all" href="/videos/">العودة إلى جميع المرئيات</a>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
