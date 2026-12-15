import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import AboutProfile from "@/components/AboutProfile";
import { BooksListing, GovernanceListing, NewsListing, VideosListing, type Query } from "@/lib/cms/listings";
import { PublishedContent, CmsNotice } from "@/lib/cms/views";
import { facilityStatistics, publicPage } from "@/lib/cms/content";

type PageLink = { title: string; description: string; href: string; action: string; external?: boolean };
type PageDetails = { eyebrow: string; title: string; description: string; links: PageLink[]; empty?: string };

const pages: Record<string, PageDetails> = {
  about: {
    eyebrow: "من نحن",
    title: "عن رواء",
    description: "جمعية رواء للتنمية الأسرية جمعية غير ربحية تُعنى ببناء الأسرة وتمكينها من خلال برامج متخصصة وكوادر متميزة.",
    links: [
      { title: "الدليل التعريفي", description: "تعرّفوا على الجمعية وتوجهاتها من خلال دليلها التعريفي.", href: "/documents/intro.pdf", action: "عرض الدليل", external: true },
      { title: "مجالاتنا", description: "اكتشفوا ما يحرك عملنا في التنمية الأسرية.", href: "/#focus", action: "استكشف المجالات" },
    ],
  },
  governance: {
    eyebrow: "الشفافية والحوكمة",
    title: "الحوكمة",
    description: "تصفحوا ملفات الحوكمة والتقارير المتاحة بصيغة PDF في مكتبة واضحة وسهلة الاستخدام.",
    links: [],
  },
  videos: {
    eyebrow: "محتوى مرئي",
    title: "مرئيات",
    description: "شاهدوا المواد المرئية المنشورة عبر جمعية رواء .",
    links: [],
  },
  books: {
    eyebrow: "مكتبة رواء",
    title: "كتب",
    description: "مساحة مخصصة لكتب الجمعية وإصداراتها.",
    links: [],
  },
  news: {
    eyebrow: "آخر المستجدات",
    title: "أخبار رواء",
    description: "اقرأوا أخبار الجمعية وشراكاتها من خلال جريدتنا المصوّرة، واختاروا الخبر للاطلاع على تفاصيله ومصدره.",
    links: [],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) {
    const result = await publicPage("/" + slug);
    return result.status === "ready" ? { title: result.data.data.title, description: result.data.data.seo?.description } : {};
  }
  return { title: `${page.title} | جمعية رواء للتنمية الأسرية`, description: page.description };
}

export default async function InnerPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Query> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) {
    const result = await publicPage("/" + slug);
    if (result.status === "missing" || result.status === "disabled") notFound();
    return <main className="inner-page"><FloatingHeader /><section className="inner-content"><div className="section-shell">
      {result.status === "ready" ? <><h1>{result.data.data.title}</h1><PublishedContent page={result.data.data} /></> : <CmsNotice state={result.status} />}
    </div></section><SiteFooter /></main>;
  }
  const query = await searchParams;

  if (slug === "about") {
    const stats = await facilityStatistics();
    return <main className="inner-page"><FloatingHeader /><AboutProfile partnerships={stats.status === "ready" ? stats.data.data.partnerships : undefined} /><SiteFooter /></main>;
  }

  return (
    <main className="inner-page">
      <FloatingHeader />
      <section className={`inner-hero${slug === "governance" ? " governance-inner-hero" : slug === "videos" ? " videos-inner-hero" : slug === "books" ? " books-inner-hero" : slug === "news" ? " news-inner-hero" : ""}`}>
        <div className="section-shell inner-hero-content">
          <span className="inner-eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
        </div>
      </section>
      <section className={`inner-content${slug === "governance" ? " governance-page-content" : slug === "videos" ? " videos-page-content" : slug === "books" ? " books-page-content" : slug === "news" ? " news-page-content" : ""}`}>
        <div className="section-shell">
          {slug === "governance" && <>
            <div className="governance-page-heading">
              <span className="section-kicker">مكتبة الحوكمة</span>
              <h2>الملفات والتقارير </h2>
              <p>جميع ملفات الحوكمة المنشورة لدى الجمعية، متاحة للاطلاع بصيغة PDF.</p>
            </div>
            <GovernanceListing />
          </>}
          {slug === "videos" && <VideosListing query={query} />}
          {slug === "books" && <BooksListing query={query} />}
          {slug === "news" && <NewsListing query={query} />}
          {page.links.length > 0 && <div className="inner-card-grid">
            {page.links.map((link) => <a className="inner-card" href={link.href} key={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}>
              <h2>{link.title}</h2>
              <p>{link.description}</p>
              <span>{link.action}</span>
            </a>)}
          </div>}
          {page.empty && <p className="inner-empty">{page.empty}</p>}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
