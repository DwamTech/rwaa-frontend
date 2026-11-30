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
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = journeyRef.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const distance = Math.max(1, rect.height - window.innerHeight);
        setProgress(clamp(-rect.top / distance));
        setMobile(window.innerWidth <= 760);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const heroExit = ease(0.13, 0.43, progress);
  const aboutEnter = ease(0.57, 0.86, progress);
  const stairsEnter = ease(0.26, 0.67, progress);
  const travel = ease(0.31, 0.83, progress);
  const liftOpacity = 1 - ease(0.2, 0.4, progress);
  const stepsOpacity = ease(0.28, 0.45, progress) * (1 - ease(0.62, 0.8, progress));
  const explainOpacity = ease(0.66, 0.84, progress);

  return (
    <div className="family-journey" ref={journeyRef} id="home">
      <span className="journey-anchor" id="about" aria-hidden="true" />
      <div className="journey-stage">
        <div className="journey-backdrop" style={{ opacity: ease(0.35, 0.9, progress) }} />
        <div className="journey-grid" aria-hidden="true" />
        <div className="journey-glow" aria-hidden="true" style={{ transform: `translate3d(${travel * 30}vw, ${travel * 6}vh, 0)` }} />

        <div
          className="journey-hero-copy"
          style={{ opacity: 1 - heroExit, transform: `translate3d(0, ${-36 * heroExit}px, 0)`, pointerEvents: heroExit > 0.6 ? "none" : "auto" }}
        >
          <div className="eyebrow"><span className="eyebrow-line" /> أهلًا بكم في رواء</div>
          <h1>حين تنمو الأسرة،<br /><em>يزدهر المجتمع.</em></h1>
          <p>نؤمن أن الأسرة الواعية والمتماسكة هي بداية الأثر الجميل. في جمعية رواء للتنمية الأسرية، نضع الإنسان والأسرة في قلب اهتمامنا.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#about">اكتشف الجمعية</a>
            <a className="button button-outline" href="#documents">تصفّح وثائقنا</a>
          </div>
          <div className="journey-scroll-cue"><span className="scroll-track"><span /></span><span>اكتشف الحكاية بالتمرير</span></div>
        </div>

        <div className="journey-stairs" aria-hidden="true" style={{ opacity: stairsEnter, transform: `translate3d(0, ${(1 - stairsEnter) * 100}px, 0)` }}>
          <img src="/family-stairs.webp" alt="" />
        </div>

        <div
          className="journey-figures"
          style={{ transform: `translate3d(${mobile ? 0 : travel * 36}vw, ${travel * (mobile ? 24 : 55)}px, 0)` }}
          aria-label="أب وابنه ينتقلان معًا من بداية الرحلة إلى التعرف على الجمعية"
        >
          <img className="journey-pose pose-lift" src="/family-lift.webp" alt="أب يرفع ابنه بسعادة" style={{ opacity: liftOpacity }} />
          <img className="journey-pose pose-steps" src="/family-steps.webp" alt="أب يمسك يد ابنه ويشير إلى الدرج" style={{ opacity: stepsOpacity }} />
          <img className="journey-pose pose-explain" src="/family-explain.webp" alt="أب يشرح لابنه عن الجمعية" style={{ opacity: explainOpacity }} />
        </div>

        <div
          className="journey-about-copy"
          style={{ opacity: aboutEnter, transform: `translate3d(0, ${(1 - aboutEnter) * 52}px, 0)`, pointerEvents: aboutEnter < 0.5 ? "none" : "auto" }}
        >
          <span className="section-kicker">من نحن</span>
          <h2>رواء... اسم يحمل معنى <span>النماء والعطاء</span></h2>
          <p>جمعية رواء للتنمية الأسرية جمعية تُعنى بالأسرة، وتعمل على تعزيز الوعي والتمكين والتماسك الأسري. نؤمن أن كل خطوة تُعين الأسرة على النمو تصنع أثرًا يمتد إلى المجتمع كله.</p>
          <a className="journey-about-link" href="/documents/intro.pdf" target="_blank" rel="noopener noreferrer">اطّلع على الدليل التعريفي <span aria-hidden="true">←</span></a>
        </div>

        <div className="journey-progress" aria-hidden="true"><span style={{ height: `${Math.max(8, progress * 100)}%` }} /></div>
      </div>
    </div>
  );
}
