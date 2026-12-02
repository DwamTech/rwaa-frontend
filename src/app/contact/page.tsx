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
      <div className="contact-hero-orbit" aria-hidden="true"><span /><span /></div>
      <div className="section-shell contact-hero-inner">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">رواء أقرب إليكم</span>
          <h1 id="contact-title">تواصلوا معنا <em>حيثما كنتم</em></h1>
          <p>تابعوا أخبارنا وقصصنا، تواصلوا معنا مباشرة، أو تعرّفوا على مواقع رواء وأكاديمياتها.</p>
          <a href="#social-channels" className="contact-hero-link">استكشفوا قنواتنا <ArrowIcon /></a>
        </div>
        <div className="contact-hero-emblem" aria-hidden="true"><span className="contact-emblem-ring" /><img src="/logo-transparent.png" alt="" /><span className="contact-emblem-caption">رواء تجمعنا</span></div>
      </div>
    </section>

    <section className="contact-content" id="social-channels">
      <div className="section-shell">
        <div className="contact-section-heading"><span>حساباتنا الرسمية</span><h2>كونوا أقرب إلى حكايات رواء</h2><p>اختاروا منصتكم المفضلة لمتابعة محتوى الجمعية ومستجداتها.</p></div>
        <div className="contact-social-grid">
          {socialLinks.map((link, index) => <a className={`contact-social-card contact-social-${link.className}`} href={link.href} target="_blank" rel="noopener noreferrer" key={link.href} style={{ animationDelay: `${index * 90}ms` }} aria-label={`زيارة حساب رواء على ${link.name}`}>
            <span className="contact-social-icon"><img src={`/social/${link.icon}.svg`} alt="" /></span>
            <span className="contact-social-text"><strong>{link.name}</strong><small dir="ltr">{link.handle}</small></span>
            <span className="contact-social-arrow"><ArrowIcon /></span>
          </a>)}
        </div>

        <div className="contact-section-heading contact-direct-heading"><span>تواصل مباشر</span><h2>رسالة واحدة تقرّبنا</h2><p>يسعدنا تواصلكم ومتابعتكم لقناة الجمعية.</p></div>
        <div className="contact-direct-grid">
          <a className="contact-direct-card contact-direct-message" href="https://wa.me/966554336647" target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span><small>للاستفسارات والتواصل</small><strong>راسلوا رواء على واتساب</strong></span><ArrowIcon /></a>
          <a className="contact-direct-card contact-direct-channel" href="https://whatsapp.com/channel/0029Vb6xE892ZjCnusjMvi0S" target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span><small>لمتابعة أخبارنا</small><strong>انضموا إلى قناة واتساب</strong></span><ArrowIcon /></a>
        </div>

        <div className="contact-section-heading contact-locations-heading"><span>تفضلوا بزيارتنا</span><h2>مواقع رواء</h2><p>اعثروا على الموقع المناسب وافتحوا الاتجاهات مباشرة.</p></div>
        <div className="contact-location-grid">
          {locations.map((location, index) => <a className="contact-location-card" href={location.href} target="_blank" rel="noopener noreferrer" key={location.href} style={{ animationDelay: `${index * 100}ms` }}>
            <span className="contact-location-icon"><PinIcon /></span><span className="contact-location-copy"><small>{location.detail}</small><strong>{location.name}</strong></span><span className="contact-location-action">عرض الموقع <ArrowIcon /></span>
          </a>)}
        </div>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
