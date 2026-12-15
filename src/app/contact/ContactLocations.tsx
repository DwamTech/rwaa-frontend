"use client";

import { useState } from "react";
import { externalLink } from "@/lib/cms/api";
import type { Contact, ContactLocation } from "@/lib/cms/site";

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

function PinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export default function ContactLocations({ contact, branches, organizationName }: {
  contact?: Contact;
  branches: ContactLocation[];
  organizationName: string;
}) {
  const headquarters = contact?.business_details;
  const map = externalLink(headquarters?.map_url);
  const locations = [
    ...(map || headquarters?.address ? [{ id: "headquarters", name: organizationName, description: "مقر الجمعية", href: map, address: headquarters?.address }] : []),
    ...branches.flatMap((location) => {
      const href = externalLink(location.map_url);
      return href ? [{ ...location, href }] : [];
    }),
  ];
  const [selectedId, setSelectedId] = useState<string>();
  const [loadedMap, setLoadedMap] = useState<string>();
  const active = locations.find(({ id }) => id === selectedId) ?? locations[0];

  if (!active) return <p className="inner-empty" role="status">لا توجد مواقع منشورة حاليًا.</p>;
  const mapSrc = active.address
    ? `https://www.google.com/maps?q=${encodeURIComponent(active.address)}&output=embed`
    : null;

  return <div className="contact-location-layout">
    <div className="contact-location-grid" aria-label="اختيار موقع على الخريطة">
      {locations.map((location, index) => <article className={`contact-location-card ${active.id === location.id ? "is-selected" : ""}`} key={location.id}>
        <button className="contact-location-select" type="button" onClick={() => {
          if (active.id !== location.id) {
            setSelectedId(location.id);
            setLoadedMap(undefined);
          }
        }} aria-pressed={active.id === location.id}>
          <span className="contact-location-top"><span className="contact-location-icon"><PinIcon /></span><span className="contact-location-index">{String(index + 1).padStart(2, "0")}</span></span>
          <span className="contact-location-copy"><small>{location.description || "موقع الجمعية"}</small><strong>{location.name}</strong></span>
        </button>
        {location.href && <a className="contact-location-action" href={location.href} target="_blank" rel="noopener noreferrer">افتحوا الاتجاهات <ArrowIcon /></a>}
      </article>)}
    </div>
    <div className="contact-map-panel">
      <div className="contact-map-header">
        <div>
          <span>معاينة على الخريطة</span>
          <strong aria-live="polite">{active.name}</strong>
          {active.address && <p className="contact-map-address">{active.address}</p>}
        </div>
        {active.href && <a href={active.href} target="_blank" rel="noopener noreferrer">الاتجاهات <ArrowIcon /></a>}
      </div>
      <div className="contact-map-frame">
        {mapSrc && loadedMap !== mapSrc && <div className="contact-map-loading" role="status"><PinIcon /><span>جارٍ تحميل الخريطة…</span></div>}
        {mapSrc && <iframe key={active.id + mapSrc} title={`خريطة ${active.name}`} src={mapSrc} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => setLoadedMap(mapSrc)} />}
        {!mapSrc && <p className="contact-map-loading">معاينة الخريطة غير متاحة لهذا الموقع.</p>}
      </div>
    </div>
  </div>;
}
