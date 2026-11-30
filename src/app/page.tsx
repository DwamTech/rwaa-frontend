const docs = [
  { title: "الدليل التعريفي", description: "تعرفوا على الجمعية وتوجهاتها", href: "/documents/intro.pdf", type: "عن الجمعية" },
  { title: "التقرير السنوي 2025", description: "اطّلعوا على التقرير السنوي للجمعية", href: "/documents/annual-2025.pdf", type: "التقارير" },
  { title: "درجة الحوكمة 2025", description: "الدرجة المعتمدة لحوكمة الجمعية", href: "/documents/governance-2025.pdf", type: "الحوكمة" },
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function LeafIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M47 14C25 14 13 24 13 41c0 7 5 12 12 12 17 0 27-14 22-39Z" stroke="currentColor" strokeWidth="2"/><path d="M14 50c7-13 17-21 31-27" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function FamilyIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="22" cy="19" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="43" cy="19" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="38" r="5" stroke="currentColor" strokeWidth="2"/><path d="M10 43v-8c0-5 4-9 9-9h6c4 0 7 2 8 6m21 11v-8c0-5-4-9-9-9h-5c-4 0-7 2-9 6M23 51v-3c0-5 4-9 9-9s9 4 9 9v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function SparkIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="m32 7 5 18 18 5-18 5-5 18-5-18-18-5 18-5 5-18Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m49 7 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="currentColor"/></svg>;
}

export default function Home() {
  return (
    <main>
      <div className="topline"><span>جمعية رواء للتنمية الأسرية</span><span className="topline-detail">معًا لأسرة تنمو وتزدهر</span></div>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="العودة إلى الرئيسية">
          <img src="/logo-transparent.png" alt="شعار جمعية رواء للتنمية الأسرية" />
          <span>جمعية رواء <small>للتنمية الأسرية</small></span>
        </a>
        <nav aria-label="التنقل الرئيسي">
          <a href="#about">عن الجمعية</a><a href="#focus">مجالات الاهتمام</a><a href="#documents">الوثائق</a><a href="#connect">تواصل معنا</a>
        </nav>
        <a className="header-cta" href="#documents">تعرّف على رواء <ArrowIcon /></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> أهلًا بكم في رواء</div>
          <h1>حين تنمو الأسرة،<br /><em>يزدهر المجتمع.</em></h1>
          <p>نؤمن أن الأسرة الواعية والمتماسكة هي بداية الأثر الجميل. في جمعية رواء للتنمية الأسرية، نضع الإنسان والأسرة في قلب اهتمامنا.</p>
          <div className="hero-actions"><a className="button button-primary" href="#about">اكتشف الجمعية <ArrowIcon /></a><a className="button button-outline" href="#documents">تصفّح وثائقنا</a></div>
          <div className="hero-note"><span className="note-mark">✦</span><span>مساحة للنمو، والوعي، والارتقاء بالأسرة</span></div>
        </div>
        <div className="hero-art" aria-label="شعار جمعية رواء للتنمية الأسرية">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-circle"><img src="/logo-transparent.png" alt="" /></div>
          <span className="float-tag tag-one">تنمية <b>تبدأ من الأسرة</b></span><span className="float-tag tag-two">رواء <b>للإنسان والأسرة</b></span>
          <span className="dot dot-orange" /><span className="dot dot-teal" />
        </div>
      </section>

      <section className="intro-band" id="about">
        <div className="section-shell intro-layout">
          <div><span className="section-kicker">من نحن</span><h2>رواء... اسم يحمل معنى <span>النماء والعطاء</span></h2></div>
          <div className="intro-text"><p>جمعية رواء للتنمية الأسرية جمعية تُعنى بالأسرة، وتعمل على تعزيز الوعي والتمكين والتماسك الأسري. نؤمن أن كل خطوة تُعين الأسرة على النمو تصنع أثرًا يمتد إلى المجتمع كله.</p><a className="text-link" href="/documents/intro.pdf" target="_blank" rel="noopener noreferrer">اطّلع على الدليل التعريفي <ArrowIcon /></a></div>
        </div>
      </section>

      <section className="focus-section" id="focus">
        <div className="section-shell">
          <div className="section-heading"><div><span className="section-kicker">ما الذي يحركنا؟</span><h2>الأسرة في قلب <span>كل خطوة</span></h2></div><p>ننظر إلى التنمية الأسرية كرحلة مستمرة؛ تبدأ بالمعرفة، وتنمو بالدعم، وتثمر في حياة أكثر استقرارًا.</p></div>
          <div className="focus-grid">
            <article className="focus-card"><div className="focus-icon teal"><FamilyIcon /></div><h3>أسرة متماسكة</h3><p>تعزيز الروابط الأسرية وبناء بيئة يسودها التفاهم والاحترام.</p><span className="card-line" /></article>
            <article className="focus-card"><div className="focus-icon orange"><SparkIcon /></div><h3>وعي ينمو</h3><p>إتاحة المعرفة التي تساعد أفراد الأسرة على اتخاذ خطوات أكثر وعيًا.</p><span className="card-line" /></article>
            <article className="focus-card"><div className="focus-icon sand"><LeafIcon /></div><h3>أثر مستدام</h3><p>الاهتمام بما يدعم نمو الأسرة ويُسهم في ازدهار المجتمع.</p><span className="card-line" /></article>
          </div>
        </div>
      </section>

      <section className="quote-section"><div className="section-shell quote-layout"><span className="quote-symbol">“</span><p>نؤمن أن كل أسرة تستحق فرصة للنمو، وكل خطوة نحو وعي أكبر تصنع فارقًا.</p><span className="quote-flourish" aria-hidden="true">✳</span></div></section>

      <section className="documents-section" id="documents"><div className="section-shell"><div className="section-heading"><div><span className="section-kicker">الشفافية والمعرفة</span><h2>وثائق <span>الجمعية</span></h2></div><p>يمكنكم الاطلاع على الوثائق المتاحة للتعرّف على الجمعية ومتابعة أعمالها.</p></div><div className="docs-grid">{docs.map((doc) => <a className="doc-card" href={doc.href} target="_blank" rel="noopener noreferrer" key={doc.href}><span className="doc-type">{doc.type}</span><div className="doc-icon"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M9 3h10l5 5v20H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6"/><path d="M19 3v6h5M11 17h9M11 21h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></div><h3>{doc.title}</h3><p>{doc.description}</p><span className="doc-link">عرض الملف <ArrowIcon /></span></a>)}</div></div></section>

      <section className="contact-section" id="connect"><div className="section-shell contact-panel"><div className="contact-decoration" aria-hidden="true">رواء</div><div className="contact-content"><span className="section-kicker">لنبدأ من هنا</span><h2>معًا نحو أسرة <span>أكثر ازدهارًا</span></h2><p>تعرفوا أكثر على جمعية رواء ورحلتها في التنمية الأسرية من خلال دليلها التعريفي.</p><a className="button button-light" href="/documents/intro.pdf" target="_blank" rel="noopener noreferrer">استكشف الدليل التعريفي <ArrowIcon /></a></div></div></section>
      <footer><div className="section-shell footer-inner"><div className="footer-brand"><img src="/logo-transparent.png" alt="شعار جمعية رواء" /><div><strong>جمعية رواء</strong><span>للتنمية الأسرية</span></div></div><p>نمو الأسرة، ازدهار المجتمع.</p><span>© {new Date().getFullYear()} جمعية رواء للتنمية الأسرية</span></div></footer>
    </main>
  );
}
