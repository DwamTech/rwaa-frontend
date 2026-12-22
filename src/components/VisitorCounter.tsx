"use client";

import { useEffect, useState } from "react";

import styles from "./VisitorCounter.module.css";

// Kept at module level: one count per page load, not one per in-app navigation.
let visit: Promise<number | null> | undefined;

function recordVisit() {
  visit ??= fetch("/site-visits/", { method: "POST", cache: "no-store" })
    .then((response) => (response.ok ? response.json() : null))
    .then((body) => (typeof body?.count === "number" ? body.count : null))
    .catch(() => null);
  return visit;
}

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    recordVisit().then((value) => { if (active) setCount(value); });
    return () => { active = false; };
  }, []);

  if (count === null) return null;

  return (
    <div className={`section-shell ${styles.row}`}>
      <p className={styles.counter}>
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>
        </span>
        <span className={styles.label}>زيارات الموقع</span>
        <bdi className={styles.number} dir="ltr">{count === undefined ? "…" : count.toLocaleString("en-US")}</bdi>
      </p>
    </div>
  );
}
