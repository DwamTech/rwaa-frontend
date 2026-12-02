import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { newsItems } from "@/data/news";

export const dynamicParams = false;

export function generateStaticParams() {
  return newsItems.map(({ slug }) => ({ newsSlug: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ newsSlug: string }> }): Promise<Metadata> {
  const { newsSlug } = await params;
  const item = newsItems.find(({ slug }) => slug === newsSlug);
  if (!item) return {};
  return { title: `${item.title} | جمعية رواء للتنمية الأسرية`, description: item.summary };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ newsSlug: string }> }) {
  const { newsSlug } = await params;
  const item = newsItems.find(({ slug }) => slug === newsSlug);
  if (!item) notFound();

  return <main className="news-detail-page">
    <FloatingHeader />
    <header className="news-detail-hero">
      <div className="section-shell"><a className="news-detail-back" href="/news/">العودة إلى الأخبار</a><span className="news-detail-category">{item.category}</span><h1>{item.title}</h1><p>{item.summary}</p><span className="news-detail-date">{item.date}</span></div>
    </header>
    <article className="news-detail-article section-shell">
      <figure><img src={item.storyImage} alt="صورة تعبيرية مرتبطة بالخبر" /><figcaption>صورة تعبيرية</figcaption></figure>
      <div className="news-detail-body">{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="news-detail-source"><span>المصدر</span><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.sourceName} <span aria-hidden="true">↗</span></a></div><a className="news-detail-more" href="/news/">تصفحوا جميع الأخبار</a></div>
    </article>
    <SiteFooter />
  </main>;
}
