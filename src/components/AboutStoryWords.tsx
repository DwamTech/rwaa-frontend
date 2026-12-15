"use client";

import { useEffect, useRef } from "react";
import styles from "./AboutProfile.module.css";

export default function AboutStoryWords() {
  const wordsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const words = wordsRef.current;
    if (!words || !("IntersectionObserver" in window)) return;

    words.dataset.reveal = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      words.dataset.reveal = "revealed";
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(words);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={wordsRef} className={styles.storyWords} role="list">
      <li>تاريخ يذكر</li>
      <li>واقع معاش</li>
      <li>مستقبل واعد</li>
    </ul>
  );
}
