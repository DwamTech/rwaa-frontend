"use client";

import { useState } from "react";

const channels = [
  { name: "سناب شات", handle: "rwaa1444", icon: "snapchat", href: "https://www.snapchat.com/add/rwaa1444", theme: "snapchat" },
  { name: "تيك توك", handle: "@rwaa1444", icon: "tiktok", href: "https://www.tiktok.com/@rwaa1444", theme: "tiktok" },
  { name: "إنستغرام", handle: "@rwaa1444", icon: "instagram", href: "https://www.instagram.com/rwaa1444", theme: "instagram" },
  { name: "إكس", handle: "@rwaa2023", icon: "x", href: "https://x.com/rwaa2023", theme: "x" },
  { name: "يوتيوب", handle: "@rwaa2023", icon: "youtube", href: "https://www.youtube.com/@rwaa2023?sub_confirmation=1", theme: "youtube" },
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export default function ContactSocial() {
  const [selected, setSelected] = useState(0);
  const active = channels[selected];

  return <>
    <div className="contact-social-experience">
      <div className="contact-social-choices" role="group" aria-label="اختر حساب رواء">
        {channels.map((channel, index) => <div className={`contact-social-choice contact-social-choice-${channel.theme} ${selected === index ? "is-active" : ""}`} key={channel.href} onMouseEnter={() => setSelected(index)}>
          <button type="button" onClick={() => setSelected(index)} onFocus={() => setSelected(index)} aria-pressed={selected === index} aria-label={`عرض حساب رواء على ${channel.name}`}>
            <span className="contact-social-choice-icon"><img src={`/social/brands/${channel.icon}.svg`} alt="" /></span>
            <span className="contact-social-choice-copy"><strong>{channel.name}</strong><small dir="ltr">{channel.handle}</small></span>
            <span className="contact-social-choice-number">{String(index + 1).padStart(2, "0")}</span>
          </button>
          <a href={channel.href} target="_blank" rel="noopener noreferrer" aria-label={`زيارة حساب رواء على ${channel.name}`} title={`زيارة ${channel.name}`}><ArrowIcon /></a>
        </div>)}
      </div>
      <div className={`contact-social-stage contact-social-stage-${active.theme}`}>
        <div className="contact-social-stage-top"><span>قنوات رواء الرسمية</span><span dir="ltr">{String(selected + 1).padStart(2, "0")} / 05</span></div>
        <div className="contact-social-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="contact-social-stage-icon" key={active.icon} aria-hidden="true"><img src={`/social/brands/${active.icon}.svg`} alt="" /></div>
        <div className="contact-social-stage-content" key={active.href}>
          <span>تابعوا رواء على</span><h3>{active.name}</h3><p dir="ltr">{active.handle}</p>
          <a href={active.href} target="_blank" rel="noopener noreferrer">زيارة الحساب <ArrowIcon /></a>
        </div>
      </div>
    </div>
    <div className="contact-social-ticker" aria-hidden="true"><div>{[0, 1].map((copy) => <span key={copy}>سناب شات <i /> تيك توك <i /> إنستغرام <i /> إكس <i /> يوتيوب <i /></span>)}</div></div>
  </>;
}
