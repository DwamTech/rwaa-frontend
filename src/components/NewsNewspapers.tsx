import { newsItems } from "@/data/news";
import { cmsMedia } from "@/lib/cms/api";
import type { News } from "@/lib/cms/content";

const paperNotes = [
  ["الحوار يبدأ بالإنصات", "وقت للعائلة كل يوم"],
  ["خبرات تصنع أثرًا", "التعاون يفتح آفاقًا"],
  ["المعرفة تجمعنا", "خطوات صغيرة تنمّي الأسرة"],
];

export default function NewsNewspapers({ items }: { items: News[] }) {
  return <div className="news-newspapers">
    {items.map((item, index) => <a className="news-reader" href={`/news/${item.slug}/`} key={item.slug} aria-label={`قراءة الخبر: ${item.title}`} style={{ animationDelay: `${index * 120}ms` }}>
      <div className="news-reader-scene">
        <img className="news-reader-photo" src={newsItems[index % newsItems.length].fatherImage} alt="مشهد تعبيري لأب يقرأ جريدة" loading="lazy" />
        <div className="news-paper-ink" aria-hidden="true">
          <div className="news-paper-masthead"><strong>رواء</strong><span>أخبار الجمعية</span></div>
          <div className="news-paper-body">
            <div className="news-paper-story">
              <span>{item.category}</span><strong>{item.title}</strong>
              <div className="news-paper-briefs">{paperNotes[index % paperNotes.length].map((note) => <span key={note}>{note}</span>)}</div>
            </div>
            <div className="news-paper-photo-column">
              <div className="news-paper-image">{cmsMedia(item.featured_image_url) && <img src={cmsMedia(item.featured_image_url)!} alt="" loading="lazy" />}</div>
              <span className="news-paper-photo-note">من صفحات رواء <span aria-hidden="true">—</span> الأسرة والمعرفة</span>
            </div>
          </div>
        </div>
      </div>
      <div className="news-reader-caption"><span>{item.category} · {item.date_label}</span><h3>{item.title}</h3><span className="news-reader-open">قراءة الخبر <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></span></div>
    </a>)}
  </div>;
}
