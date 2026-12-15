import FamilyJourney from "@/components/FamilyJourney";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import GovernanceScoreboard from "@/components/GovernanceScoreboard";
import GovernancePdfDownload from "@/components/GovernancePdfDownload";
import VideoMonitors from "@/components/VideoMonitors";
import { FileCards } from "./files/file-cards";
import VisionBooksScene from "@/components/VisionBooksScene";
import BankAccounts from "@/components/BankAccounts";
import NewsNewspapers from "@/components/NewsNewspapers";
import BeneficiaryFeedback from "@/components/BeneficiaryFeedback";

import { filesList, governance, identity, moduleState, newsHome, videoList, visibility } from "@/lib/cms/content";
import { CmsNotice } from "@/lib/cms/views";
import { cmsMedia } from "@/lib/cms/api";

const pagePreviews = [
  { id: "videos", title: "مرئيات", eyebrow: "رواء بالصوت والصورة", description: "مساحة لقصص ومحتوى مرئي يقرّب أفكار التنمية الأسرية، وتُضاف إليها أعمال رواء عند نشرها.", href: "/videos/", action: "استكشف المرئيات" },
  { id: "books", title: "إصدارات", eyebrow: "معرفة تبقى", description: "مساحة لإصدارات الجمعية ومصادرها المعرفية؛ تُضاف المواد إليها عند نشرها.", href: "/files/", action: "استكشف الإصدارات" },
];

export default async function Home() {
  const [news, files, videos, governancePages, modules, brand, flags] = await Promise.all([
    newsHome(), filesList("?per_page=3"), videoList({ perPage: 3, random: true }), governance(), moduleState(), identity(), visibility(),
  ]);
  const familyName = brand.status === "ready" ? brand.data.data.name.ar ?? undefined : undefined;
  const logo = brand.status === "ready" ? cmsMedia(brand.data.data.logo_url) ?? undefined : undefined;
  const descriptions = brand.status === "ready" ? brand.data.data.description.ar ?? undefined : undefined;
  const giving = modules.status === "ready" && modules.data.modules.donations;
  return (
    <main>
      <FloatingHeader />

      <FamilyJourney logo={logo} description={descriptions} showGovernance={governancePages.status === "ready"} />

      <VisionBooksScene />

      {governancePages.status === "ready" && <section className="governance-showcase" id="governance">
        <div className="section-shell">
          <div className="governance-showcase-heading">
            <div className="governance-showcase-heading-copy"><span className="governance-showcase-kicker">نتائج التقييم</span><h2>درجة الحوكمة <span>2025</span></h2><p>مؤشرات تقييم جمعية رواء وفق معايير المركز الوطني لتنمية القطاع غير الربحي.</p></div>
            <img className="governance-national-logo" src="/social/national-center-transparent.png" alt="شعار المركز الوطني لتنمية القطاع غير الربحي" width="650" height="285" loading="lazy" />
          </div>
          <GovernanceScoreboard />
          <div className="governance-showcase-actions"><GovernancePdfDownload /><a className="governance-showcase-more" href="/governance/">جميع ملفات الحوكمة</a></div>
        </div>
      </section>}

      {pagePreviews.filter((preview) => preview.id === "videos" ? videos.status !== "disabled" : files.status !== "disabled" && files.status !== "missing").map((preview) => <section className={`home-preview home-preview-${preview.id}`} id={preview.id} key={preview.id}>
        <div className="section-shell home-preview-grid">
          <div className="home-preview-copy">
            <span className="home-preview-eyebrow">{preview.eyebrow}</span>
            <h2>{preview.title}</h2>
            <p>{preview.description}</p>
            <a href={preview.href} className="home-preview-link">{preview.action}</a>
          </div>
          {preview.id === "videos" ? <div className="home-preview-visual">
            {videos.status === "ready" && videos.data.data.length ? <VideoMonitors videos={videos.data.data} /> : <CmsNotice state={videos.status} />}
          </div> : <div className="home-books-models">{files.status === "ready" && files.data.data.length
            ? <FileCards files={files.data.data} compact />
            : <CmsNotice state={files.status} empty="لا توجد ملفات منشورة حاليًا." />}</div>}
        </div>
      </section>)}

      {news.status !== "disabled" && <section className="home-news-scene" id="news" aria-labelledby="home-news-title">
        <div className="section-shell">
          <div className="home-news-heading"><div><span className="home-preview-eyebrow">من صحف رواء</span><h2 id="home-news-title">أخبارنا</h2><p>تابع أخبار جمعية رواء وبرامجها، وافتح الجريدة لقراءة تفاصيل كل خبر</p></div><a href="/news/" className="home-news-all">جميع الأخبار <span aria-hidden="true">←</span></a></div>
          {news.status === "ready" && news.data.data.length ? <NewsNewspapers items={news.data.data.slice(0, 3)} /> : <CmsNotice state={news.status} />}
        </div>
      </section>}

      {giving && <section className="quote-section" aria-labelledby="giving-title">
        <div className="section-shell quote-panel">
          <div className="giving-header">
            <div className="quote-content">
              <span className="quote-kicker">ساهموا مع رواء</span>
              <h2 id="giving-title">عطاؤكم ينمّي <strong>أسرةً ومستقبلًا</strong></h2>
              <p>اختاروا مجال الدعم المناسب، ثم انسخوا رقم الآيبان لإتمام مساهمتكم البنكية بسهولة.</p>
            </div>
            <div className="giving-card-scene" aria-hidden="true">
              <div className="giving-card-glow" />
              <div className="giving-card">
                <div className="giving-card-top"><span>بطاقة العطاء</span><img src={logo ?? "/logo-transparent.png"} alt={familyName ?? ""} /></div>
                <span className="giving-card-chip"><i /><i /><i /><i /></span>
                <div className="giving-card-bottom"><strong>رواء</strong><span>للتنمية الأسرية</span></div>
              </div>
            </div>
          </div>
          <div className="quote-ornament" aria-hidden="true"><span /><span /><span /></div>
          <BankAccounts />
        </div>
      </section>}

      {modules.status === "ready" && modules.data.modules.feedback &&
        <BeneficiaryFeedback enabled={flags.status === "ready" && flags.data.module_feedback_enabled === true} />}

      <SiteFooter />
    </main>
  );
}
