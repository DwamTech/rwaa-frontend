"use client";

import { useState } from "react";

const locations = [
  { name: "جمعية رواء للتنمية الأسرية", detail: "مقر الجمعية", href: "https://maps.app.goo.gl/j6FBqrYw2Jf1mqFCA?g_st=ipc", mapQuery: "جمعية رواء للتنمية الأسرية بمكة المكرمة، ابراهيم بن عباد بن اساف بن عدي، الخضراء، مكة 24263" },
  { name: "أكاديمية رواء", detail: "موقع الأكاديمية", href: "https://maps.app.goo.gl/d971JAhDKbohzGXg7?g_st=ipc", mapQuery: "FX6F+FXC مجمع مدارس الإنجاز الأهلية بالشرائع، الراشدية، مكة 24268" },
  { name: "أكاديمية رواء للفتيات", detail: "موقع الأكاديمية", href: "https://maps.app.goo.gl/VEhJ5nTYotqPUTNj9?g_st=aw", mapQuery: "مدارس نخبة موهوب مكة، 3466 سلمان الفارسي، الراشدية، مكة 24269" },
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

function PinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export default function ContactLocations() {
  const [selected, setSelected] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const active = locations[selected];

  return <div className="contact-location-layout">
    <div className="contact-location-grid" aria-label="اختيار موقع على الخريطة">
      {locations.map((location, index) => <article className={`contact-location-card ${selected === index ? "is-selected" : ""}`} key={location.href}>
        <button className="contact-location-select" type="button" onClick={() => { if (selected !== index) { setLoaded(false); setSelected(index); } }} aria-pressed={selected === index}>
          <span className="contact-location-top"><span className="contact-location-icon"><PinIcon /></span><span className="contact-location-index">{String(index + 1).padStart(2, "0")}</span></span>
          <span className="contact-location-copy"><small>{location.detail}</small><strong>{location.name}</strong></span>
        </button>
        <a className="contact-location-action" href={location.href} target="_blank" rel="noopener noreferrer">افتحوا الاتجاهات <ArrowIcon /></a>
      </article>)}
    </div>
    <div className="contact-map-panel">
      <div className="contact-map-header"><div><span>معاينة على الخريطة</span><strong aria-live="polite">{active.name}</strong></div><a href={active.href} target="_blank" rel="noopener noreferrer">الاتجاهات <ArrowIcon /></a></div>
      <div className="contact-map-frame">
        {!loaded && <div className="contact-map-loading" role="status"><PinIcon /><span>جارٍ تحميل الخريطة…</span></div>}
        <iframe key={active.href} title={`خريطة ${active.name}`} src={`https://www.google.com/maps?q=${encodeURIComponent(active.mapQuery)}&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => setLoaded(true)} />
      </div>
    </div>
  </div>;
}
