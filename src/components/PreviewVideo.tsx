"use client";

import { useEffect, useRef, useState } from "react";

type PreviewProps = { src?: string; poster?: string; showPlay?: boolean; autoPlayOnTouch?: boolean };

export default function PreviewVideo({ src, poster, showPlay = true, autoPlayOnTouch = false }: PreviewProps) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [nearby, setNearby] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visibleOnTouch, setVisibleOnTouch] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const fallback = "/vision-family-reading-covered.webp";

  useEffect(() => {
    if (!src || poster || !frame.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px 0px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [src, poster]);

  useEffect(() => {
    const target = frame.current;
    if (!autoPlayOnTouch || !target || !("IntersectionObserver" in window)) return;
    const touchMotion = matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    const update = () => setVisibleOnTouch(touchMotion.matches && visible);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      update();
    }, { threshold: 0.5 });
    observer.observe(target);
    touchMotion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      touchMotion.removeEventListener("change", update);
    };
  }, [autoPlayOnTouch]);

  const touchPreview = autoPlayOnTouch && visibleOnTouch;
  const load = src && (nearby || hovered || ready || touchPreview);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (load && (hovered || touchPreview) && !motion.matches && !document.hidden) {
        element.muted = true;
        void element.play().catch(() => {});
      } else {
        element.pause();
      }
    };
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [hovered, load, touchPreview]);

  const showVideo = ready && (!poster || playing);
  return <div ref={frame} className={`visual-preview${touchPreview && !showVideo ? " is-panning" : ""}`} aria-hidden="true"
    onPointerEnter={(event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") setHovered(true); }}
    onPointerLeave={() => setHovered(false)}>
    <img src={poster || fallback} alt="" loading="lazy" decoding="async"
      onError={(event) => {
        const image = event.currentTarget;
        if (image.getAttribute("src") !== fallback) image.setAttribute("src", fallback);
      }} />
    {src && <video ref={video} src={load ? src : undefined} muted loop playsInline preload={load ? "metadata" : "none"}
      className={showVideo ? "is-visible" : undefined}
      onLoadedData={() => setReady(true)} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setReady(false); setPlaying(false); }} />}
    {showPlay && <span className="home-video-monitor-play"><svg viewBox="0 0 32 32" fill="none"><path d="m12 7 15 9-15 9V7Z" fill="currentColor" /></svg></span>}
  </div>;
}
