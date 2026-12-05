import type { Metadata } from "next";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import "./contact.css";

export const metadata: Metadata = {
  title: "تواصل معنا | جمعية رواء للتنمية الأسرية",
  description: "جميع حسابات جمعية رواء للتنمية الأسرية الرسمية، وقنوات التواصل ومواقع الجمعية والأكاديميات.",
};

const socialLinks = [
  { name: "سناب شات", handle: "rwaa1444", icon: "snapchat", href: "https://www.snapchat.com/add/rwaa1444", className: "snapchat" },
  { name: "تيك توك", handle: "@rwaa1444", icon: "tiktok", href: "https://www.tiktok.com/@rwaa1444", className: "tiktok" },
  { name: "إنستغرام", handle: "@rwaa1444", icon: "instagram", href: "https://www.instagram.com/rwaa1444", className: "instagram" },
  { name: "إكس", handle: "@rwaa2023", icon: "x", href: "https://x.com/rwaa2023", className: "x" },
  { name: "يوتيوب", handle: "@rwaa2023", icon: "youtube", href: "https://www.youtube.com/@rwaa2023?sub_confirmation=1", className: "youtube" },
];

const locations = [
  { name: "جمعية رواء للتنمية الأسرية", detail: "مقر الجمعية", href: "https://maps.app.goo.gl/j6FBqrYw2Jf1mqFCA?g_st=ipc" },
  { name: "أكاديمية رواء", detail: "موقع الأكاديمية", href: "https://maps.app.goo.gl/d971JAhDKbohzGXg7?g_st=ipc" },
  { name: "أكاديمية رواء للفتيات", detail: "موقع الأكاديمية", href: "https://maps.app.goo.gl/VEhJ5nTYotqPUTNj9?g_st=aw" },
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

function PinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export default function ContactPage() {
  return <main className="contact-page">
    <FloatingHeader />

    <section className="contact-hero" aria-labelledby="contact-title">
      <div className="section-shell contact-hero-inner">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">جمعية رواء للتنمية الأسرية</span>
          <h1 id="contact-title">مساحةٌ للتواصل<span>وأثرٌ يستمر.</span></h1>
          <p>يسعدنا أن نسمع منكم، وأن نشارككم أخبار رواء ومواقعها وقنواتها الرسمية.</p>
          <div className="contact-hero-actions">
            <a className="contact-hero-primary" href="https://wa.me/966554336647" target="_blank" rel="noopener noreferrer"><img src="/social/whatsapp.svg" alt="" />راسلوا رواء <ArrowIcon /></a>
            <a className="contact-hero-secondary" href="#social-channels">حساباتنا الرسمية <ArrowIcon /></a>
          </div>
        </div>
      </div>
      <span className="contact-hero-line" aria-hidden="true" />
    </section>

    <section className="contact-direct-section" aria-labelledby="contact-direct-title">
      <div className="section-shell contact-direct-panel">
        <div className="contact-section-heading contact-direct-heading">
          <span>01 / تواصل مباشر</span><h2 id="contact-direct-title">نبدأ الحديث من هنا</h2>
          <p>اختاروا الطريقة الأقرب إليكم للتواصل مع الجمعية أو متابعة جديدها.</p>
        </div>
        <div className="contact-direct-grid">
          <a className="contact-direct-card contact-direct-message" href="https://wa.me/966554336647" target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span className="contact-direct-copy"><small>للاستفسارات والتواصل</small><strong>تحدثوا معنا مباشرة</strong><span dir="ltr">+966 55 433 6647</span></span><span className="contact-direct-arrow"><ArrowIcon /></span></a>
          <a className="contact-direct-card contact-direct-channel" href="https://whatsapp.com/channel/0029Vb6xE892ZjCnusjMvi0S" target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span className="contact-direct-copy"><small>أخبار الجمعية في مكان واحد</small><strong>قناة رواء على واتساب</strong><span>انضموا وتابعوا المستجدات</span></span><span className="contact-direct-arrow"><ArrowIcon /></span></a>
        </div>
      </div>
    </section>

    <section className="contact-social-section" id="social-channels" aria-labelledby="contact-social-title">
      <div className="section-shell">
        <div className="contact-section-heading contact-social-heading"><span>02 / حساباتنا الرسمية</span><h2 id="contact-social-title">حكايات رواء أقرب إليكم</h2><p>تابعوا المحتوى والأنشطة عبر المنصة التي تفضلونها.</p></div>
        <div className="contact-social-grid">
          {socialLinks.map((link, index) => <a className={`contact-social-card contact-social-${link.className}`} href={link.href} target="_blank" rel="noopener noreferrer" key={link.href} style={{ animationDelay: `${index * 80}ms` }} aria-label={`زيارة حساب رواء على ${link.name}`}>
            <span className="contact-social-card-top"><span className="contact-social-icon"><img src={`/social/${link.icon}.svg`} alt="" /></span><span className="contact-social-index">{String(index + 1).padStart(2, "0")}</span></span>
            <span className="contact-social-text"><strong>{link.name}</strong><small dir="ltr">{link.handle}</small></span>
            <span className="contact-social-action">زيارة الحساب <ArrowIcon /></span>
          </a>)}
        </div>
      </div>
    </section>

    <section className="contact-locations-section" id="contact-locations" aria-labelledby="contact-locations-title">
      <div className="section-shell">
        <div className="contact-section-heading contact-locations-heading"><span>03 / تفضلوا بزيارتنا</span><h2 id="contact-locations-title">مواقع رواء</h2><p>ثلاث وجهات تجمعنا بكم. اختاروا الموقع وافتحوا الاتجاهات مباشرة.</p></div>
        <div className="contact-location-grid">
          {locations.map((location, index) => <a className="contact-location-card" href={location.href} target="_blank" rel="noopener noreferrer" key={location.href} style={{ animationDelay: `${index * 100}ms` }}>
            <span className="contact-location-top"><span className="contact-location-icon"><PinIcon /></span><span className="contact-location-index">{String(index + 1).padStart(2, "0")}</span></span>
            <span className="contact-location-copy"><small>{location.detail}</small><strong>{location.name}</strong></span><span className="contact-location-action">افتحوا الاتجاهات <ArrowIcon /></span>
          </a>)}
        </div>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
