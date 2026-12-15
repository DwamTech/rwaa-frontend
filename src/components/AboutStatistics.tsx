"use client";

import { useEffect, useRef, useState } from "react";
import { statistics, views } from "./aboutContent";
import styles from "./AboutProfile.module.css";

function animatedNumber(value: string, progress: number) {
  const parts = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!parts) return value;
  const [, prefix, digits, suffix] = parts;
  const target = Number(digits.replaceAll(",", ""));
  const current = Math.round(target * progress);
  const plus = prefix.includes("+") || suffix.startsWith("+");
  const leading = plus ? `+${prefix.replace("+", "")}` : prefix;
  const trailing = suffix.startsWith("+") ? suffix.slice(1) : suffix;
  return `${leading}${digits.includes(",") ? current.toLocaleString("en-US") : current}${trailing}`;
}

export default function AboutStatistics({ partnerships }: { partnerships?: number }) {
  const figures = statistics.flatMap((entry) => {
    if (entry.label !== "عدد الشراكات") return [entry];
    return typeof partnerships === "number" ? [{ ...entry, number: String(partnerships) }] : [];
  });
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setVisible(true);
      setProgress(0);
      const animate = (now: number) => {
        if (!start) start = now;
        const elapsed = Math.min((now - start) / 2100, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={sectionRef} className={`${styles.section} ${styles.numbersSection}${visible ? ` ${styles.numbersVisible}` : ""}`} id="numbers">
    <div className={styles.shell}>
      <div className={styles.sectionHeading}><span className={styles.accent} /><h2>الإحصائيات العامة</h2></div>
      <div className={styles.statsGrid}>{figures.map((stat) => <article key={stat.label}>
        <strong aria-label={animatedNumber(stat.number, 1)}><span aria-hidden="true">{animatedNumber(stat.number, progress)}</span></strong>
        <span>{stat.label}</span>
      </article>)}</div>
      <div className={styles.viewsPanel}><h3>عدد المشاهدات</h3><div>{views.map((view) => <article key={view.network}>
        <span>{view.network}</span>
        <strong aria-label={animatedNumber(view.number, 1)}><span aria-hidden="true">{animatedNumber(view.number, progress)}</span></strong>
      </article>)}</div></div>
    </div>
  </section>;
}
