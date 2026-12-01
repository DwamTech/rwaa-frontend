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
      <div className="governance-file-cover" aria-hidden="true">
        <span className="governance-cover-brand">رواء <small>للتنمية الأسرية</small></span>
        <span className="governance-cover-year">{file.year}</span>
        <svg viewBox="0 0 64 64" fill="none"><path d="M17 7h21l10 10v38H17a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z" stroke="currentColor" strokeWidth="2"/><path d="M38 7v11h10M22 31h20M22 39h20M22 47h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        <span className="governance-cover-format">PDF</span>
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
