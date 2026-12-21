"use client";

import { useState } from "react";

import { externalLink } from "@/lib/cms/api";
import { socialChannels, type Contact } from "@/lib/cms/site";

const additionalNetworks = [
  { key: "facebook", label: "فيسبوك", icon: null },
  { key: "linkedin", label: "لينكدإن", icon: null },
  { key: "threads", label: "ثريدز", icon: null },
] as const;

function socialAccount(name: string, value?: string | null, icon: string | null = null) {
  const href = externalLink(value);
  if (!href) return [];
  const handle = new URL(href).pathname.split("/").filter(Boolean).at(-1) ?? "";
  return [{ name, icon, href, handle }];
}

function SocialIcon({ icon }: { icon: string | null }) {
  return icon ? <img src={`/social/brands/${icon}.svg`} alt="" />
    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="m10 13 4-4m-6 7-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m2 1 1-1m2-1 1-1a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0" />
    </svg>;
}

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export default function ContactSocial({ contact }: { contact?: Contact }) {
  const telegramChannels = contact?.telegram_channels?.length
    ? contact.telegram_channels
    : [{ url: contact?.social.telegram, label: null }];
  const channels = [
    ...[...socialChannels, ...additionalNetworks].flatMap(({ key, label, icon }) =>
      socialAccount(label, contact?.social[key], icon)),
    ...telegramChannels.flatMap(({ url, label }) => socialAccount(label || "تيليجرام", url)),
  ];
  const [selected, setSelected] = useState(0);
  const index = Math.min(selected, channels.length - 1);
  const active = channels[index];
  if (!active) return <p className="inner-empty" role="status">لا توجد روابط تواصل منشورة حاليًا.</p>;

  return <>
    <div className="contact-social-experience">
      <div className="contact-social-choices" role="group" aria-label="اختيار حساب رواء">
        {channels.map((channel, row) => {
          const select = () => setSelected(row);
          const visitLabel = `زيارة حساب رواء على ${channel.name}`;
          const content = <>
            <span className="contact-social-choice-icon"><SocialIcon icon={channel.icon} /></span>
            <span className="contact-social-choice-copy"><strong>{channel.name}</strong><small dir="ltr">{channel.handle}</small></span>
            <span className="contact-social-choice-number">{String(row + 1).padStart(2, "0")}</span>
          </>;
          return <div className={`contact-social-choice contact-social-choice-${channel.icon ?? "default"} ${index === row ? "is-active" : ""}`} key={channel.href} onMouseEnter={select}>
            <div className="contact-social-choice-desktop">
              <button className="contact-social-choice-main" type="button" onClick={select} onFocus={select} aria-pressed={index === row} aria-label={`عرض حساب رواء على ${channel.name}`}>{content}</button>
              <a className="contact-social-choice-arrow" href={channel.href} target="_blank" rel="noopener noreferrer" aria-label={visitLabel} title={`زيارة ${channel.name}`}><ArrowIcon /></a>
            </div>
            <a className="contact-social-choice-mobile" href={channel.href} target="_blank" rel="noopener noreferrer" aria-label={visitLabel} onFocus={select} onClick={select}>
              <span className="contact-social-choice-main">{content}</span>
              <span className="contact-social-choice-arrow"><ArrowIcon /></span>
            </a>
          </div>;
        })}
      </div>
      <div className={`contact-social-stage contact-social-stage-${active.icon ?? "default"}`}>
        <div className="contact-social-stage-top"><span>قنوات رواء الرسمية</span><span dir="ltr">{String(index + 1).padStart(2, "0")} / {String(channels.length).padStart(2, "0")}</span></div>
        <div className="contact-social-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="contact-social-stage-icon" key={`icon-${active.href}`} aria-hidden="true"><SocialIcon icon={active.icon} /></div>
        <div className="contact-social-stage-content" key={`content-${active.href}`}>
          <span>حساب رواء على</span><h3>{active.name}</h3><p dir="ltr">{active.handle}</p>
          <a href={active.href} target="_blank" rel="noopener noreferrer">زيارة الحساب <ArrowIcon /></a>
        </div>
      </div>
    </div>
    <div className="contact-social-ticker" aria-hidden="true"><div>{[0, 1].map((copy) => <span key={copy}>{channels.map((channel) => <span key={channel.href}>{channel.name} <i /></span>)} <i /></span>)}</div></div>
  </>;
}
