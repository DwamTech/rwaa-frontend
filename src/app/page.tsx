import FamilyJourney from "@/components/FamilyJourney";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import GovernanceDocuments from "@/components/GovernanceDocuments";
import VideoMonitors from "@/components/VideoMonitors";
import BookShowcase from "@/components/BookShowcase";
import VisionBooksScene from "@/components/VisionBooksScene";

const pagePreviews = [
  { id: "videos", title: "مرئيات", eyebrow: "رواء بالصوت والصورة", description: "مساحة لقصص ومحتوى مرئي يقرّب أفكار التنمية الأسرية، وتُضاف إليها أعمال رواء عند نشرها.", href: "/videos/", action: "استكشف المرئيات" },
  { id: "books", title: "إصدارات", eyebrow: "معرفة تبقى", description: "مساحة لإصدارات الجمعية ومصادرها المعرفية؛ تُضاف المواد إليها عند نشرها.", href: "/books/", action: "استكشف الإصدارات" },
  { id: "news", title: "أخبار", eyebrow: "ما يستجد في رواء", description: "تابعوا مستجدات الجمعية وروابط حساباتها الرسمية من صفحة الأخبار.", href: "/news/", action: "تابع الأخبار" },
];

export default function Home() {
  return (
    <main>
      <FloatingHeader />

      <FamilyJourney />

      <VisionBooksScene />

      <section className="governance-showcase" id="governance">
        <div className="section-shell">
          <div className="governance-showcase-heading">
            <div><span className="section-kicker">الشفافية والاطلاع</span><h2>الحوكمة <span>في رواء</span></h2></div>
            {/* <p>ملفات الجمعية المتاحة، مرتبة بوضوح لسهولة الاطلاع عليها.</p> */}
          </div>
          <GovernanceDocuments />
          <a className="governance-page-link" href="/governance/">استكشف صفحة الحوكمة</a>
        </div>
      </section>

      {pagePreviews.map((preview) => <section className={`home-preview home-preview-${preview.id}`} id={preview.id} key={preview.id}>
        <div className="section-shell home-preview-grid">
          <div className="home-preview-copy">
            <span className="home-preview-eyebrow">{preview.eyebrow}</span>
            <h2>{preview.title}</h2>
            <p>{preview.description}</p>
            <a href={preview.href} className="home-preview-link">{preview.action}</a>
          </div>
          {preview.id === "videos" ? <div className="home-preview-visual">
            <VideoMonitors />
          </div> : preview.id === "books" ? <div className="home-books-models" aria-hidden="true"><BookShowcase /></div> : <div className="home-preview-visual" aria-hidden="true">
            <span className="home-preview-visual-label">جمعية رواء للتنمية الأسرية</span>
            <strong>{preview.title}</strong>
            <span className="home-preview-visual-line" />
          </div>}
        </div>
      </section>)}

      <section className="quote-section" aria-label="ما نؤمن به">
        <div className="section-shell quote-panel">
          <div className="quote-content">
            <span className="quote-kicker">إيماننا بالأسرة</span>
            <blockquote><p>نؤمن أن <strong>كل أسرة تستحق فرصة للنمو،</strong> وكل خطوة نحو وعي أكبر تصنع فارقًا.</p></blockquote>
            <span className="quote-credit">جمعية رواء للتنمية الأسرية</span>
          </div>
          <div className="quote-ornament" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
