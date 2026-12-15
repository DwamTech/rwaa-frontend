"use client";

import { cmsMedia, externalLink } from "@/lib/cms/api";
import { useCmsSite } from "@/lib/cms/provider";
import { rwaaLogo, rwaaName, socialChannels, whatsAppUrl } from "@/lib/cms/site";

const optionalNetworks = [
  { key: "facebook", label: "فيسبوك" },
  { key: "linkedin", label: "لينكدإن" },
  { key: "threads", label: "ثريدز" },
] as const;

export default function SiteFooter() {
  const { identity, contact } = useCmsSite();
  const name = identity?.name.ar ?? rwaaName;
  const logo = cmsMedia(identity?.logo_url) ?? rwaaLogo;
  const whatsapp = whatsAppUrl(contact?.phones.whatsapp);
  const channel = externalLink(contact?.social.whatsapp_channel);
  const socialLinks: { label: string; href: string; icon: string }[] = socialChannels.flatMap((entry) => {
    const href = externalLink(contact?.social[entry.key]);
    return href ? [{ ...entry, href }] : [];
  });
  if (whatsapp) socialLinks.push({ label: "واتساب", href: whatsapp, icon: "whatsapp" });
  const telegramChannels = contact?.telegram_channels?.length
    ? contact.telegram_channels
    : [{ url: contact?.social.telegram, label: null }];
  const textLinks = [
    ...optionalNetworks.map(({ key, label }) => ({ url: contact?.social[key], label })),
    ...telegramChannels.map(({ url, label }) => ({ url, label: label || "تيليجرام" })),
  ].flatMap(({ url, label }) => {
    const href = externalLink(url);
    return href ? [{ href, label }] : [];
  });
  const hasSocialLinks = socialLinks.length > 0 || textLinks.length > 0 || channel;
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-identity">
          <div className="footer-brand-row">
            <a className="footer-brand" href="/" aria-label={name + "، العودة للرئيسية"}>
              <span className="footer-logo"><img src={logo} alt="" /></span>
              <span className="footer-brand-name">{name === rwaaName ? <><strong>جمعية رواء</strong><small>للتنمية الأسرية</small></> : <strong>{name}</strong>}</span>
            </a>
            <img className="footer-vision-logo" src="/saudi-vision-2030.webp" width={400} height={271} alt="رؤية السعودية 2030" loading="lazy" />
          </div>
          <nav className="footer-legal-links" aria-label="روابط الشروط والخصوصية">
            <a href="/terms/">الشروط والأحكام</a>
            <a href="/privacy/">سياسة الخصوصية</a>
          </nav>
        </div>
        {hasSocialLinks && <div className="footer-social">
          <span className="footer-social-title">تواصلوا معنا</span>
          <div className="footer-social-links">
            {socialLinks.map((link) => <a key={link.icon} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}><img src={`/social/${link.icon}.svg`} alt="" /></a>)}
            {channel && <a className="footer-channel-link" href={channel} target="_blank" rel="noopener noreferrer" aria-label="قناة رواء على واتساب"><img src="/social/whatsapp.svg" alt="" /><span>القناة</span></a>}
            {textLinks.map(({ href, label }) => <a key={href} className="footer-channel-link" href={href} target="_blank" rel="noopener noreferrer"><bdi>{label}</bdi></a>)}
          </div>
        </div>}
      </div>
      <div className="section-shell footer-bottom">
        <span className="footer-credit-intro">تصميم وتطوير</span>
        <a href="https://dwam-tech.com/" target="_blank" rel="noopener noreferrer" aria-label="زيارة موقع شركة دوام للتقنية">
          <img src="/02.webp" alt="شعار دوام" />
        </a>
        <span>للبرمجيات</span>
      </div>
    </footer>
  );
}
