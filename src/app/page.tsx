import FamilyJourney from "@/components/FamilyJourney";
import FloatingHeader from "@/components/FloatingHeader";

const socialLinks = [
  { label: "سناب شات", href: "https://www.snapchat.com/add/rwaa1444", icon: "snapchat" },
  { label: "تيك توك", href: "https://www.tiktok.com/@rwaa1444", icon: "tiktok" },
  { label: "إنستغرام", href: "https://www.instagram.com/rwaa1444", icon: "instagram" },
  { label: "إكس", href: "https://x.com/rwaa2023", icon: "x" },
  { label: "يوتيوب", href: "https://www.youtube.com/@rwaa2023?sub_confirmation=1", icon: "youtube" },
  { label: "واتساب", href: "https://wa.me/966554336647", icon: "whatsapp" },
];

function LeafIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M47 14C25 14 13 24 13 41c0 7 5 12 12 12 17 0 27-14 22-39Z" stroke="currentColor" strokeWidth="2"/><path d="M14 50c7-13 17-21 31-27" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function FamilyIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="22" cy="19" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="43" cy="19" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="38" r="5" stroke="currentColor" strokeWidth="2"/><path d="M10 43v-8c0-5 4-9 9-9h6c4 0 7 2 8 6m21 11v-8c0-5-4-9-9-9h-5c-4 0-7 2-9 6M23 51v-3c0-5 4-9 9-9s9 4 9 9v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function BookIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 50c-7-5-15-6-23-5V15c9-1 17 1 23 6 6-5 14-7 23-6v30c-8-1-16 0-23 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M32 21v29M15 24c4 0 8 1 11 3M49 24c-4 0-8 1-11 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

export default function Home() {
  return (
    <main>
      <FloatingHeader />

      <FamilyJourney />

      <section className="focus-section" id="focus">
        <div className="focus-backdrop" aria-hidden="true">
          <span className="focus-glow focus-glow-teal" />
          <span className="focus-glow focus-glow-warm" />
          <span className="focus-orbit" />
        </div>
        <div className="section-shell">
          <div className="section-heading"><div><span className="section-kicker">ما الذي يحركنا؟</span><h2>الأسرة في قلب <span>كل خطوة</span></h2></div></div>
          <div className="focus-story">
            <div className="focus-principles">
              <div className="focus-card-intro">
                <span className="focus-overline">ما نؤمن به</span>
                <h3>من البيت تبدأ فرص النمو</h3>
                <p>نضع الأسرة في بداية الرحلة؛ نقوّي روابطها، ونقرّب إليها المعرفة، وندعم أثرها في المجتمع.</p>
              </div>
              <div className="focus-principle-list">
                <article className="focus-principle"><div className="focus-principle-icon teal"><FamilyIcon /></div><div><h4>علاقات أكثر تماسكًا</h4><p>روابط تنمو بالحوار والتفاهم والاحترام.</p></div></article>
                <article className="focus-principle"><div className="focus-principle-icon orange"><BookIcon /></div><div><h4>وعي يرافق الأسرة</h4><p>معرفة تساعد أفرادها على اتخاذ خطوات أوعى.</p></div></article>
                <article className="focus-principle"><div className="focus-principle-icon sand"><LeafIcon /></div><div><h4>أثر يمتد</h4><p>نمو داخل الأسرة ينعكس إيجابًا على المجتمع.</p></div></article>
              </div>
            </div>
            <figure className="focus-visual"><img src="/family-together.webp" alt="أسرة تجتمع حول كتاب في أجواء دافئة" loading="lazy" /><figcaption><span>كل خطوة تبدأ من الأسرة</span><small>ومنها يمتد الأثر</small></figcaption></figure>
          </div>
        </div>
      </section>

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

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-identity">
            <a className="footer-brand" href="#home" aria-label="جمعية رواء، العودة للرئيسية">
              <span className="footer-logo"><img src="/logo-transparent.png" alt="" /></span>
              <span className="footer-brand-name"><strong>جمعية رواء</strong><small>للتنمية الأسرية</small></span>
            </a>
            <p>نمو الأسرة، ازدهار المجتمع.</p>
          </div>
          <nav className="footer-links" aria-label="روابط الفوتر">
            <a href="#home">الرئيسية</a>
            <a href="#about">عن رواء</a>
            <a href="#focus">مجالاتنا</a>
          </nav>
          <div className="footer-social">
            <span className="footer-social-title">تواصلوا معنا</span>
            <div className="footer-social-links">
              {socialLinks.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}><img src={`/social/${link.icon}.svg`} alt="" /></a>)}
              <a className="footer-channel-link" href="https://whatsapp.com/channel/0029Vb6xE892ZjCnusjMvi0S" target="_blank" rel="noopener noreferrer" aria-label="قناة رواء على واتساب"><img src="/social/whatsapp.svg" alt="" /><span>القناة</span></a>
            </div>
          </div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} جمعية رواء للتنمية الأسرية</span><span>الأسرة في قلب كل خطوة</span></div>
      </footer>
    </main>
  );
}
