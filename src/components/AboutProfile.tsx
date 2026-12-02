import Image from "next/image";
import styles from "./AboutProfile.module.css";

const chapters = [
  { id: "family", title: "الأسرة في النظام الأساسي للحكم", pages: [6, 7, 8, 9], tone: "light" },
  { id: "story", title: "قصة رواء", pages: [10, 11], tone: "dark" },
  { id: "association", title: "أعضاء مجلس الإدارة", pages: [12, 13, 14, 15], tone: "light" },
  { id: "vision", title: "رؤيتنا", pages: [16, 17, 18, 19], tone: "sand" },
  { id: "journey", title: "مسيرة بناء جمعية رواء", pages: [20, 21, 22, 23], tone: "dark" },
  { id: "future", title: "المستقبل الواعد لجمعية رواء", pages: [40, 41], tone: "light" },
] as const;

const widePages = new Set([8, 10, 13, 14, 15, 19, 21, 23, 41]);

export default function AboutProfile() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>الملف التعريفي</span>
          <h1 id="about-title">من نحن</h1>
          <span className={styles.heroRule} aria-hidden="true" />
        </div>
      </section>

      <nav className={styles.chapterNav} aria-label="أقسام الملف التعريفي">
        <div className={styles.chapterNavInner}>
          {chapters.map((chapter) => (
            <a href={`#${chapter.id}`} key={chapter.id}>{chapter.title}</a>
          ))}
        </div>
      </nav>

      <div className={styles.profile}>
        {chapters.map((chapter) => (
          <section
            className={`${styles.chapter} ${styles[chapter.tone]}`}
            id={chapter.id}
            key={chapter.id}
            aria-labelledby={`${chapter.id}-title`}
          >
            <div className={styles.chapterInner}>
              <header className={styles.chapterHeading}>
                <span className={styles.chapterAccent} aria-hidden="true" />
                <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
                <span className={styles.headingLine} aria-hidden="true" />
              </header>
              <div className={styles.pages}>
                {chapter.pages.map((page) => (
                  <a
                    className={`${styles.page} ${widePages.has(page) ? styles.wide : ""}`}
                    href={`/documents/intro.pdf#page=${page}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`عرض صفحة ${page} من الملف التعريفي بحجم أكبر`}
                    key={page}
                  >
                    <Image
                      src={`/about/intro-${page}.webp`}
                      alt={`الصفحة ${page} من الملف التعريفي لجمعية رواء`}
                      width={1810}
                      height={1280}
                      sizes={widePages.has(page) ? "(max-width: 760px) 100vw, 88vw" : "(max-width: 760px) 100vw, 44vw"}
                      loading="lazy"
                    />
                    <span className={styles.pageMarker} aria-hidden="true">{page}</span>
                    <span className={styles.expandIcon} aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
