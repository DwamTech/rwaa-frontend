import Link from "next/link";
import FloatingHeader from "./FloatingHeader";
import SiteFooter from "./SiteFooter";
import styles from "./LegalPage.module.css";

export type LegalSection = { id: string; title: string; paragraphs: string[]; points?: string[] };

type LegalPageProps = {
  kind: "terms" | "privacy";
  title: string;
  description: string;
  sections: LegalSection[];
};

export default function LegalPage({ kind, title, description, sections }: LegalPageProps) {
  return <main className={styles.page}>
    <FloatingHeader />
    <section className={styles.hero} aria-labelledby="legal-title">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <Link className={styles.backLink} href="/">الرئيسية <span aria-hidden="true">/</span> الوثائق التنظيمية</Link>
          <span className={styles.kicker}>جمعية رواء للتنمية الأسرية</span>
          <h1 id="legal-title">{title}</h1>
          <p>{description}</p>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <span className={styles.artRing} />
          <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="29" y="20" width="62" height="80" rx="7" /><path d="M43 42h34M43 55h34M43 68h24M43 81h17" /><path d="M74 20v15h17" />
          </svg>
        </div>
      </div>
    </section>

    <div className={styles.switcher} aria-label="صفحات الوثائق التنظيمية">
      <Link href="/terms/" aria-current={kind === "terms" ? "page" : undefined} className={kind === "terms" ? styles.current : undefined}>الشروط والأحكام</Link>
      <Link href="/privacy/" aria-current={kind === "privacy" ? "page" : undefined} className={kind === "privacy" ? styles.current : undefined}>سياسة الخصوصية</Link>
    </div>

    <div className={styles.contentShell}>
      <div className={styles.layout}>
        <div className={styles.sections}>
          {sections.map((section, index) => <section className={styles.section} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
            <div className={styles.sectionHead}><span>{String(index + 1).padStart(2, "0")}</span><h2 id={`${section.id}-title`}>{section.title}</h2></div>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
          </section>)}
          <div className={styles.contactCard}>
            <div><span>للاستفسارات</span><h2>نحن هنا للإجابة</h2><p>للاستفسار عن هذه الصفحة، يمكن التواصل مع جمعية رواء عبر قنواتها الرسمية.</p></div>
            <Link href="/contact/">التواصل معنا <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <aside className={styles.aside} aria-label="محتويات الصفحة">
          <span className={styles.asideLabel}>في هذه الصفحة</span>
          <nav>{sections.map((section, index) => <a href={`#${section.id}`} key={section.id}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>)}</nav>
          <div className={styles.asideNote}>توضح هذه الصفحة طريقة عمل الموقع في نسخته الحالية.</div>
        </aside>
      </div>
    </div>
    <SiteFooter />
  </main>;
}
