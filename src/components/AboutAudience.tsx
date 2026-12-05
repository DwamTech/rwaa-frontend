"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AboutProfile.module.css";

const familyCount = 2_134_312;

export default function AboutAudience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(familyCount);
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
      setCount(0);
      const animate = (now: number) => {
        if (!start) start = now;
        const progress = Math.min((now - start) / 1900, 1);
        setCount(Math.round(familyCount * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={sectionRef} className={`${styles.section} ${styles.audienceSection}${visible ? ` ${styles.audienceVisible}` : ""}`}>
    <div className={`${styles.shell} ${styles.audienceLayout}`}>
      <div className={styles.audienceCopy}>
        <span className={styles.smallLabel}>الفئة المستهدفة</span>
        <h2>الأسر بمنطقة مكة المكرمة</h2>
      </div>
      <div className={styles.audienceNumber}>
        <span>عدد الأسر بمنطقة مكة المكرمة</span>
        <strong aria-label="2,134,312 أسرة"><span aria-hidden="true">{count.toLocaleString("en-US")}</span></strong>
        <span>أسرة</span>
        <small>وزارة الاقتصاد والتخطيط</small>
      </div>
    </div>
  </section>;
}
