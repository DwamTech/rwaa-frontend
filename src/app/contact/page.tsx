import type { Metadata } from "next";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactLocations from "./ContactLocations";
import ContactSocial from "./ContactSocial";
import { contact, identity, read } from "@/lib/cms/content";
import { externalLink } from "@/lib/cms/api";
import { rwaaName, whatsAppLink, whatsAppUrl, type ContactLocation } from "@/lib/cms/site";
import "./contact.css";

export const metadata: Metadata = {
  title: "تواصلوا معنا | جمعية رواء للتنمية الأسرية",
  description: "جميع حسابات جمعية رواء للتنمية الأسرية الرسمية، وقنوات التواصل ومواقع الجمعية والأكاديميات.",
};

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export default async function ContactPage() {
  const [contacts, brand, locations] = await Promise.all([
    contact(), identity(), read<{ data: ContactLocation[] }>("/api/site-contact/locations"),
  ]);
  const data = contacts.status === "ready" ? contacts.data : undefined;
  const phone = data?.phones.whatsapp;
  const whatsapp = whatsAppUrl(phone);
  const heroWhatsapp = whatsAppLink(data);
  const channel = externalLink(data?.social.whatsapp_channel);
  const email = data?.business_details.email;
  const directNumbers = [
    { label: "هاتف الدعم", number: data?.phones.support_phone },
    { label: "هاتف الإدارة", number: data?.phones.management_phone },
  ].filter(({ number }) => number && /^\+[1-9][0-9]{7,14}$/.test(number) && (!whatsapp || number !== phone));
  const name = brand.status === "ready" ? brand.data.data.name.ar ?? rwaaName : rwaaName;
  return <main className="contact-page">
    <FloatingHeader />

    <section className="contact-hero" aria-labelledby="contact-title">
      <div className="section-shell contact-hero-inner">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">{name}</span>
          <h1 id="contact-title">مساحةٌ للتواصل<span>وأثرٌ يستمر.</span></h1>
          <p>نسعد بالتواصل عبر قنوات رواء الرسمية. وتضم الصفحة مواقع الجمعية ووسائل متابعة أخبارها.</p>
          <div className="contact-hero-actions">
            {heroWhatsapp && <a className="contact-hero-primary" href={heroWhatsapp} target="_blank" rel="noopener noreferrer"><img src="/social/whatsapp.svg" alt="" />التواصل عبر الواتس آب <ArrowIcon /></a>}
            <a className="contact-hero-secondary" href="#social-channels">حساباتنا الرسمية <ArrowIcon /></a>
          </div>
        </div>
      </div>
      <span className="contact-hero-line" aria-hidden="true" />
    </section>

    <section className="contact-direct-section" aria-labelledby="contact-direct-title">
      <div className="section-shell contact-direct-layout">
        <div className="contact-section-heading contact-direct-heading">
          <span>01 / تواصل مباشر</span><h2 id="contact-direct-title">نبدأ الحديث من هنا</h2>
          <p>قنوات للتواصل المباشر مع الجمعية ومتابعة أخبارها.</p>
          <div className="contact-direct-signal" aria-hidden="true"><span /><span /><span /><img src="/social/whatsapp.svg" alt="" /></div>
        </div>
        <div className="contact-direct-grid">
          {whatsapp && <a className="contact-direct-card contact-direct-message" href={whatsapp} target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span className="contact-direct-copy"><small>للاستفسارات والتواصل</small><strong>مراسلة الجمعية عبر واتس آب</strong><span dir="ltr">{phone}</span></span><span className="contact-direct-arrow"><ArrowIcon /></span></a>}
          {channel && <a className="contact-direct-card contact-direct-channel" href={channel} target="_blank" rel="noopener noreferrer"><span className="contact-direct-icon"><img src="/social/whatsapp.svg" alt="" /></span><span className="contact-direct-copy"><small>أخبار الجمعية في مكان واحد</small><strong>قناة رواء على واتس آب</strong><span>متابعة مستجدات الجمعية</span></span><span className="contact-direct-arrow"><ArrowIcon /></span></a>}
          {directNumbers.map(({ label, number }) => <a className="contact-direct-card" href={`tel:${number}`} key={label}>
            <span className="contact-direct-copy"><strong>{label}</strong><span dir="ltr">{number}</span></span>
            <span className="contact-direct-arrow"><ArrowIcon /></span>
          </a>)}
          {email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && <a className="contact-direct-card" href={`mailto:${email}`}>
            <span className="contact-direct-copy"><strong>البريد الإلكتروني</strong><span dir="ltr">{email}</span></span>
            <span className="contact-direct-arrow"><ArrowIcon /></span>
          </a>}
          {contacts.status !== "ready" && <p role="status">تعذّر تحميل بيانات التواصل.</p>}
        </div>
      </div>
    </section>

    <section className="contact-social-section" id="social-channels" aria-labelledby="contact-social-title">
      <div className="section-shell">
        <div className="contact-section-heading contact-social-heading"><span>02 / حساباتنا الرسمية</span><h2 id="contact-social-title">حكايات رواء على منصات التواصل</h2><p>أخبار رواء وأنشطتها عبر حساباتها الرسمية.</p></div>
        <ContactSocial contact={data} />
      </div>
    </section>

    <section className="contact-locations-section" id="contact-locations" aria-labelledby="contact-locations-title">
      <div className="section-shell">
        <div className="contact-section-heading contact-locations-heading"><span>03 / زيارة الجمعية</span><h2 id="contact-locations-title">مواقع رواء</h2><p>يمكن اختيار الموقع وعرض الاتجاهات على الخريطة.</p></div>
        <ContactLocations contact={data} branches={locations.status === "ready" ? locations.data.data : []} organizationName={name} />
      </div>
    </section>
    <SiteFooter />
  </main>;
}
