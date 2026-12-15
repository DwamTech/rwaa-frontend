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
  const [active, setActive] = useState(false);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setProgress(1);
      return;
    }

    let frame = 0;
    let running = false;
    let cycleStart = 0;
    let lastPaint = 0;
    const animate = (now: number) => {
      if (!cycleStart) cycleStart = now;
      const phase = (now - cycleStart) % 6800;
      const nextProgress = phase < 2200
        ? 1 - (1 - phase / 2200) ** 3
        : phase < 5600
          ? 1
          : (1 - (phase - 5600) / 1200) ** 3;
      if (now - lastPaint > 32) {
        setProgress(nextProgress);
        lastPaint = now;
      }
      frame = requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        cycleStart = 0;
        setActive(true);
        frame = requestAnimationFrame(animate);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
        setActive(false);
        setProgress(1);
      }
    }, { threshold: 0.15 });
    observer.observe(board);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className={`governance-scoreboard${active ? " is-active" : ""}`} ref={boardRef} role="group" aria-label="نتائج تقييم الحوكمة لعام 2025">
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
          <svg className="governance-score-orbit" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <circle cx="50" cy="50" r="48" pathLength="100" />
          </svg>
          <div className="governance-score-ring-core"><strong aria-hidden="true">{(indicator.value * progress).toFixed(indicator.decimals)}<small>%</small></strong></div>
        </div>
        <span>{indicator.label}</span>
      </div>)}
    </div>
  </div>;
}
