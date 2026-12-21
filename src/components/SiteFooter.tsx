"use client";

import { cmsMedia, externalLink } from "@/lib/cms/api";
import { useCmsSite } from "@/lib/cms/provider";
import { rwaaLogo, rwaaName, socialChannels, whatsAppUrl } from "@/lib/cms/site";

const validEmail = (value?: string | null) => (value && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) ? value : null);
const displayPhone = (value?: string | null) => (value && /^\+[1-9][0-9]{7,14}$/.test(value) ? (value.startsWith("+966") ? `0${value.slice(4)}` : value) : null);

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
  const phone = displayPhone(contact?.phones.support_phone);
  const email = validEmail(contact?.business_details.email);
  const channel = externalLink(contact?.social.whatsapp_channel);
  const socialLinks: { label: string; href: string; icon: string }[] = socialChannels.flatMap((entry) => {
    const href = externalLink(contact?.social[entry.key]);
    return href ? [{ ...entry, href }] : [];
  });
  if (whatsapp) socialLinks.push({ label: "واتس آب", href: whatsapp, icon: "whatsapp" });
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
        {(phone || email) && <div className="footer-contact" role="group" aria-label="بيانات التواصل">
          {phone && <div className="footer-contact-item">
            <span className="footer-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
            </span>
            <span className="footer-contact-copy"><small>رقم الهاتف</small><bdi dir="ltr">{phone}</bdi></span>
          </div>}
          {email && <div className="footer-contact-item">
            <span className="footer-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 7 8.5 6.2L20.5 7" /></svg>
            </span>
            <span className="footer-contact-copy"><small>البريد الإلكتروني</small><bdi dir="ltr">{email}</bdi></span>
          </div>}
        </div>}
        {hasSocialLinks && <div className="footer-social">
          <span className="footer-social-title">تواصلوا معنا</span>
          <div className="footer-social-links">
            {socialLinks.map((link) => <a key={link.icon} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}><img src={`/social/${link.icon}.svg`} alt="" /></a>)}
            {channel && <a className="footer-channel-link" href={channel} target="_blank" rel="noopener noreferrer" aria-label="قناة رواء على واتس آب"><img src="/social/whatsapp.svg" alt="" /><span>القناة</span></a>}
            {textLinks.map(({ href, label }) => <a key={href} className="footer-channel-link" href={href} target="_blank" rel="noopener noreferrer"><bdi>{label}</bdi></a>)}
          </div>
        </div>}
      </div>
    </footer>
  );
}
