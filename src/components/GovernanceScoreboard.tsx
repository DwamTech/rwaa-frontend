"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const indicators = [
  { label: "معيار الامتثال والالتزام", value: 98.87, decimals: 2, tone: "blue" },
  { label: "الشفافية والإفصاح", value: 100, decimals: 0, tone: "mint" },
  { label: "السلامة المالية", value: 90.75, decimals: 2, tone: "teal" },
] as const;

export default function GovernanceScoreboard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = Math.min((now - start) / 1750, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.2 });
    observer.observe(board);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className={`governance-scoreboard${progress > 0 ? " is-active" : ""}`} ref={boardRef} role="group" aria-label="نتائج تقييم الحوكمة لعام 2025">
    <div className="governance-score-primary" role="group" aria-label="نتيجة تقييم الحوكمة للجمعيات المتوسطة: 95.85 من 100">
      <span className="governance-score-eyebrow">النتيجة العامة</span>
      <div className="governance-score-ring governance-score-ring-primary" style={{ "--score": `${95.85 * progress}%` } as CSSProperties}>
        <div className="governance-score-ring-core"><strong aria-hidden="true">{(95.85 * progress).toFixed(2)}</strong><small>من 100</small></div>
      </div>
      <h3>تقييم الحوكمة للجمعيات المتوسطة</h3>
    </div>

    <div className="governance-score-indicators">
      <div className="governance-score-indicators-heading"><span>مؤشرات التقييم</span><i aria-hidden="true" /></div>
      {indicators.map((indicator) => <div className={`governance-score-indicator governance-score-indicator-${indicator.tone}`} role="group" key={indicator.label} aria-label={`${indicator.label}: ${indicator.value}%`}>
        <div className="governance-score-ring governance-score-ring-small" style={{ "--score": `${indicator.value * progress}%` } as CSSProperties}>
          <div className="governance-score-ring-core"><strong aria-hidden="true">{(indicator.value * progress).toFixed(indicator.decimals)}<small>%</small></strong></div>
        </div>
        <span>{indicator.label}</span>
      </div>)}
    </div>
  </div>;
}
