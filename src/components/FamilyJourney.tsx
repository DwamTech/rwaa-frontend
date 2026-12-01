"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

export default function FamilyJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    let frame = 0;
    let current = 0;
    let target = 0;
    let previousTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const element = journeyRef.current;
      if (!element) return 0;
      const rect = element.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      return clamp(-rect.top / distance);
    };

    const animate = (time: number) => {
      frame = 0;
      const elapsed = Math.min(time - (previousTime || time - 16), 64);
      previousTime = time;
      const smoothing = 1 - Math.exp(-elapsed / 105);
      current += (target - current) * smoothing;
      if (Math.abs(target - current) < 0.0003) current = target;
      setProgress(current);
      if (current !== target) frame = requestAnimationFrame(animate);
    };

    const update = () => {
      target = measure();
      if (reducedMotion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        current = target;
        setProgress(current);
      } else if (!frame && current !== target) {
        previousTime = 0;
        frame = requestAnimationFrame(animate);
      }
    };

    const resize = () => {
      setMobile(window.innerWidth <= 760);
      update();
    };

    current = measure();
    target = current;
    setProgress(current);
    setMobile(window.innerWidth <= 760);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pageshow", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pageshow", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  const heroExit = ease(0.16, 0.51, progress);
  const aboutEnter = ease(0.51, 0.88, progress);
  const travel = ease(0.24, 0.82, progress);
  const poseMix = ease(0.29, 0.75, progress);
  const liftOpacity = 1 - poseMix;
  const explainOpacity = poseMix;

  return (
    <div className="family-journey" ref={journeyRef} id="home">
      <span className="journey-anchor" id="about" aria-hidden="true" />
      <div className="journey-stage">
        <div className="journey-second-scene" aria-hidden="true" style={{ opacity: ease(0.28, 0.76, progress) }} />
        <div className="journey-grid" aria-hidden="true" />
        <div className="journey-glow" aria-hidden="true" style={{ transform: `translate3d(${travel * 30}vw, ${travel * 6}vh, 0)` }} />

        <div
          className="journey-hero-copy"
          style={{ opacity: 1 - heroExit, transform: `translate3d(0, ${-36 * heroExit}px, 0)`, pointerEvents: heroExit > 0.6 ? "none" : "auto" }}
        >
          <div className="hero-wall-scene">
            <div className="hero-wall-logo">
            <svg viewBox="0 0 240 240" role="img" aria-label="شعار جمعية رواء للتنمية الأسرية">
              <defs>
                <filter id="hero-brush-edge" x="-10%" y="-20%" width="120%" height="140%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="grain" />
                  <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" />
                </filter>
                <filter id="hero-wall-paint" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
                  <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="3" seed="13" result="wallGrain" />
                  <feColorMatrix in="wallGrain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .45 .45 .45 0 .18" result="paintDensity" />
                  <feComposite in="SourceGraphic" in2="paintDensity" operator="in" result="porousPaint" />
                  <feDisplacementMap in="porousPaint" in2="wallGrain" scale="1.4" />
                </filter>
                <mask id="hero-brush-mask" maskUnits="userSpaceOnUse">
                  <g fill="none" stroke="white" strokeLinecap="round" filter="url(#hero-brush-edge)">
                    <path className="hero-brush-stroke" d="M220 27 C158 19 82 25 18 34" strokeWidth="54" pathLength="1" />
                    <path className="hero-brush-stroke" d="M18 75 C84 65 159 72 222 76" strokeWidth="54" pathLength="1" />
                    <path className="hero-brush-stroke" d="M220 116 C151 107 82 116 19 116" strokeWidth="54" pathLength="1" />
                    <path className="hero-brush-stroke" d="M19 157 C88 149 158 156 221 158" strokeWidth="54" pathLength="1" />
                    <path className="hero-brush-stroke" d="M221 200 C154 193 82 201 19 204" strokeWidth="56" pathLength="1" />
                  </g>
                </mask>
              </defs>
              <image href="/logo-transparent.png" width="240" height="240" filter="url(#hero-wall-paint)" mask="url(#hero-brush-mask)" />
            </svg>
            </div>
          </div>
          <h1><span className="wall-line">حين تنمو الأسرة،</span><em className="wall-line">يزدهر المجتمع.</em></h1>
          <div className="wall-rule" aria-hidden="true"><span /></div>
          <p className="wall-description">نؤمن أن الأسرة الواعية والمتماسكة هي بداية الأثر الجميل. في جمعية رواء للتنمية الأسرية، نضع الإنسان والأسرة في قلب اهتمامنا.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#about">اكتشف الجمعية</a>
            <a className="button button-outline" href="/governance/">الاطلاع على الحوكمة</a>
          </div>
          
        </div>

        <div
          className="journey-figures"
          style={{ transform: `translate3d(${mobile ? 0 : travel * 36}vw, ${travel * (mobile ? 24 : 55)}px, 0)` }}
          aria-label="أب وابنه ينتقلان معًا من بداية الرحلة إلى التعرف على الجمعية"
        >
          <img className="journey-pose pose-lift" src="/family-lift.webp" alt="أب يرفع ابنه بسعادة" style={{ opacity: liftOpacity }} />
          <img className="journey-pose pose-explain" src="/family-explain-child-face.png" alt="أب يشرح لابنه عن الجمعية بإشارة هادئة" style={{ opacity: explainOpacity }} />
        </div>

        <div
          className="journey-about-copy"
          style={{ opacity: aboutEnter, transform: `translate3d(0, ${(1 - aboutEnter) * 52}px, 0)`, pointerEvents: aboutEnter < 0.5 ? "none" : "auto" }}
        >
          <div className="eyebrow"><span className="eyebrow-line" /> من نحن</div>
          <h2><span>بناء الأسرة المكية</span><em>وتمكينها</em></h2>
          <div className="wall-rule about-wall-rule" aria-hidden="true"><span style={{ transform: `scaleX(${aboutEnter})` }} /></div>
          <p>وُلدت فكرة جمعية رواء في مكة المكرمة من رؤية تهتم برعاية الأسرة وحمايتها. وهي جمعية غير ربحية تعمل على بناء الأسرة المكية وتمكينها لمواطنة مسؤولة ببرامج متخصصة وفريق عمل متخصص، وتسعى إلى تقديم حلول إبداعية لتحديات الأسر المعاصرة.</p>
          <a className="button button-primary journey-about-button" href="/about/">تعرّف على رواء</a>
        </div>

      </div>
    </div>
  );
}
