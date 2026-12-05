const socialLinks = [
  { label: "سناب شات", href: "https://www.snapchat.com/add/rwaa1444", icon: "snapchat" },
  { label: "تيك توك", href: "https://www.tiktok.com/@rwaa1444", icon: "tiktok" },
  { label: "إنستغرام", href: "https://www.instagram.com/rwaa1444", icon: "instagram" },
  { label: "إكس", href: "https://x.com/rwaa2023", icon: "x" },
  { label: "يوتيوب", href: "https://www.youtube.com/@rwaa2023?sub_confirmation=1", icon: "youtube" },
  { label: "واتساب", href: "https://wa.me/966554336647", icon: "whatsapp" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-identity">
          <a className="footer-brand" href="/" aria-label="جمعية رواء، العودة للرئيسية">
            <span className="footer-logo"><img src="/logo-transparent.png" alt="" /></span>
            <span className="footer-brand-name"><strong>جمعية رواء</strong><small>للتنمية الأسرية</small></span>
          </a>
          <nav className="footer-legal-links" aria-label="روابط الشروط والخصوصية">
            <a href="/terms/">الشروط والأحكام</a>
            <a href="/privacy/">سياسة الخصوصية</a>
          </nav>
        </div>
        <div className="footer-social">
          <span className="footer-social-title">تواصلوا معنا</span>
          <div className="footer-social-links">
            {socialLinks.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}><img src={`/social/${link.icon}.svg`} alt="" /></a>)}
            <a className="footer-channel-link" href="https://whatsapp.com/channel/0029Vb6xE892ZjCnusjMvi0S" target="_blank" rel="noopener noreferrer" aria-label="قناة رواء على واتساب"><img src="/social/whatsapp.svg" alt="" /><span>القناة</span></a>
          </div>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>تصميم وتطوير شركة</span>
        <a href="https://dwam-tech.com/" target="_blank" rel="noopener noreferrer" aria-label="زيارة موقع شركة دوام للتقنية">
          <img src="/02.webp" alt="شعار دوام" />
        </a>
      </div>
    </footer>
  );
}
