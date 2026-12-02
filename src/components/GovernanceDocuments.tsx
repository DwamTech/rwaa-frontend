"use client";

import { useEffect, useRef, useState } from "react";

const files = [
  { title: "درجة الحوكمة 2025", description: "الدرجة المعتمدة لحوكمة الجمعية.", href: "/documents/governance-2025.pdf", type: "حوكمة", year: "2025" },
  { title: "التقرير السنوي 2025", description: "التقرير السنوي لجمعية رواء للتنمية الأسرية.", href: "/documents/annual-2025.pdf", type: "تقارير", year: "2025" },
];

export default function GovernanceDocuments() {
  const listRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !listRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(listRef.current);
    setReady(true);
    return () => observer.disconnect();
  }, []);

  return <div ref={listRef} className={`governance-files${ready ? " is-ready" : ""}${visible ? " is-visible" : ""}`}>
    {files.map((file) => <a className="governance-file" href={file.href} key={file.href} target="_blank" rel="noopener noreferrer" aria-label={`عرض ${file.title} بصيغة PDF`}>
      <div className={`governance-file-cover ${file.type === "حوكمة" ? "governance-file-cover-score" : "governance-file-cover-report"}`} aria-hidden="true">
        <div className="governance-cover-paper">
          <div className="governance-cover-paper-head">
            <img src={file.type === "حوكمة" ? "/social/national-center-transparent.png" : "/logo-transparent.png"} alt="" />
            <span>{file.year}</span>
          </div>
          <span className="governance-cover-paper-rule" />
          <strong>{file.type === "حوكمة" ? "درجة الحوكمة" : "التقرير السنوي"}</strong>
          <span className="governance-cover-paper-name">جمعية رواء للتنمية الأسرية</span>
          {file.type === "حوكمة" ? <span className="governance-cover-paper-score">95.85<small>درجة التقييم</small></span> : <span className="governance-cover-paper-report-art"><i /><i /><i /></span>}
          <span className="governance-cover-paper-foot">{file.year}<b>PDF</b></span>
        </div>
      </div>
      <div className="governance-file-info">
        <span className="governance-file-type">{file.type}</span>
        <h3>{file.title}</h3>
        <p>{file.description}</p>
        <span className="governance-file-action">فتح الملف</span>
      </div>
    </a>)}
  </div>;
}
