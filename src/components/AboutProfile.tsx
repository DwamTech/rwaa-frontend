import Image from "next/image";
import AboutAudience from "./AboutAudience";
import AboutStatistics from "./AboutStatistics";
import AboutStoryWords from "./AboutStoryWords";
import VisionBooksScene from "./VisionBooksScene";
import {
  board, chairmanMessage, departments, familyReferences, futurePlans,
  generalAssembly, milestones, quotes, story,
} from "./aboutContent";
import styles from "./AboutProfile.module.css";

const chapters = [
  { href: "#family", label: "الأسرة" },
  { href: "#story", label: "قصة رواء" },
  { href: "#association", label: "الجمعية" },
  { href: "#direction", label: "رؤيتنا ورسالتنا" },
  { href: "#journey", label: "مسيرة بناء جمعية رواء" },
  { href: "#numbers", label: "الإحصائيات العامة" },
  { href: "#future", label: "المستقبل الواعد" },
  { href: "#partners", label: "شركاء رواء" },
];

// Frame the artwork within each source image's built-in margins.
const partnerLogos = [
  { src: "/about/assets/partner-1.webp", frame: "inset(0 15% 8% 8%)" },
  { src: "/about/assets/partner-2.webp", frame: "inset(0 16% 10% 14%)" },
  { src: "/about/assets/partner-3.webp", frame: "inset(0 19% 13% 8%)" },
  { src: "/about/assets/partner-4.webp", frame: "inset(5% 10% 22% 5%)" },
  { src: "/social/national-center-transparent.png" },
  { src: "/about/assets/partner-6.webp", frame: "inset(0 14% 15% 10%)" },
  { src: "/about/assets/partner-7.webp", frame: "inset(2% 15% 24% 12%)" },
  { src: "/about/assets/partner-8.webp", frame: "inset(18% 11% 35% 1%)" },
  { src: "/about/assets/partner-9.webp", frame: "inset(0 21% 13% 14%)" },
  { src: "/about/assets/partner-10.webp", frame: "inset(16% 15% 32% 9%)" },
  { src: "/about/assets/partner-11.webp", frame: "inset(0 15% 33% 9%)" },
  { src: "/about/assets/partner-12.webp", frame: "inset(0 23% 31% 11%)" },
  { src: "/about/assets/partner-13.webp", frame: "inset(9% 7% 50% 1%)" },
  { src: "/about/assets/partner-14.webp", frame: "inset(0 20% 30% 18%)" },
  { src: "/about/assets/partner-house-of-experience.webp", alt: "مركز بيت الخبرة للبحوث والدراسات الاجتماعية الأهلي" },
  { src: "/about/assets/partner-ministry-of-education.png", alt: "شعار وزارة التعليم" },
];

export default function AboutProfile({ partnerships }: { partnerships?: number }) {
  return <>
    <section className={styles.hero} aria-labelledby="about-title">
      <div className={styles.heroContent}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>الملف التعريفي</span>
          <h1 id="about-title">من نحن</h1>
          <span className={styles.heroRule} aria-hidden="true" />
          <p>جمعية رواء للتنمية الأسرية</p>
          <span className={styles.heroPlace}>مكة المكرمة</span>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <Image src="/vision-family-reading-covered.webp" alt="" fill priority sizes="(max-width: 760px) 100vw, 48vw" />
          <span className={styles.heroVisualRing} />
        </div>
      </div>
    </section>

    <nav className={styles.chapterNav} aria-label="أقسام من نحن">
      <div className={styles.chapterNavInner}>
        {chapters.map((chapter, index) => <a href={chapter.href} key={chapter.href}>
          <span className={styles.chapterNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.chapterLabel}>{chapter.label}</span>
          <span className={styles.chapterArrow} aria-hidden="true">↙</span>
        </a>)}
      </div>
    </nav>

    <section className={`${styles.section} ${styles.quotesSection}`} id="family">
      <div className={styles.shell}>
        <div className={styles.quotesGrid}>
          {quotes.map((quote) => <figure className={styles.quoteCard} key={quote.person}>
            <div className={styles.quoteIdentity}>
              <div className={styles.quotePortrait}><Image src={quote.portrait} alt={quote.person} fill sizes="112px" /></div>
              <figcaption><span>{quote.title}</span><strong>{quote.person}</strong></figcaption>
            </div>
            <blockquote>{quote.text}</blockquote>
          </figure>)}
        </div>
        <div className={styles.referenceGrid}>
          {familyReferences.map((reference) => <article className={styles.referenceCard} key={reference.title}>
            <h2>{reference.title}</h2>
            <p>{reference.text}</p>
            <small>{reference.source}</small>
          </article>)}
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.storySection}`} id="story">
      <div className={`${styles.shell} ${styles.storyLayout}`}>
        <div className={styles.storyPhoto} aria-hidden="true" />
        <div className={styles.storyCopy}>
          <h2>قصة رواء</h2>
          {story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <AboutStoryWords />
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.associationSection}`} id="association">
      <div className={styles.shell}>
        <div className={styles.licenseShowcase}>
          <div className={styles.sectionHeading}><span className={styles.accent} /><h2>شهادة تسجيل الجمعية <small>(ترخيص الجمعية)</small></h2></div>
          <div className={styles.licenseLayout}>
            <a className={styles.licenseVisual} href="/about/assets/registration.webp" target="_blank" rel="noopener noreferrer" aria-label="عرض شهادة تسجيل الجمعية بالحجم الكامل"><Image src="/about/assets/registration.webp" alt="شهادة تسجيل جمعية رواء للتنمية الأسرية" width={790} height={580} sizes="(max-width: 800px) 100vw, 50vw" /></a>
            <div className={styles.licenseDetails}>
              <div><span>رقم الترخيص</span><strong>5280</strong></div>
              <div><span>تاريخ التسجيل</span><strong>1444/11/18 هـ</strong></div>
              <div><span>اسم الجمعية</span><strong>رواء للتنمية الأسرية بمكة المكرمة</strong></div>
              <div><span>مقرها</span><strong>مكة المكرمة</strong></div>
              <div><span>نطاق الخدمات</span><strong>حسب ما تحدده اللائحة الأساسية</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.leadershipSection}`} aria-labelledby="board-title">
      <div className={styles.shell}>
        <div className={styles.boardGrid}>
          <h2 id="board-title" className={styles.boardHeading}><span>أعضاء</span>{" "}<span>مجلس الإدارة</span></h2>
          {board.map((member) => (
            <article className={styles.boardCard} key={member.portrait}>
              <div className={styles.boardPortrait}>
                <Image src={`/about/board/${member.portrait}.webp`} alt="" fill sizes="(max-width: 760px) 102px, 126px" />
              </div>
              <div className={styles.boardMember}>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.subsectionHeading}><h2>أعضاء الجمعية العمومية</h2></div>
        <ul className={styles.membersGrid}>{generalAssembly.map((name) => <li key={name}>{name}</li>)}</ul>
      </div>
    </section>

    <section className={`${styles.section} ${styles.structureSection}`} aria-labelledby="structure-title">
      <div className={styles.shell}>
        <div className={styles.subsectionHeading}><h2 id="structure-title">الهيكل التنظيمي</h2></div>
        <div className={styles.orgChart}>
          <div className={styles.orgTop}>
            <div className={styles.orgCore}>
              <span>الجمعية العمومية</span><span>مجلس الإدارة</span><span>الإدارة التنفيذية</span>
            </div>
            <div className={styles.orgSupport}><span>السكرتارية التنفيذية</span><span>الجودة والتطوير</span></div>
          </div>
          <div className={styles.orgBranches}>
            <div className={styles.departmentGrid}>
              {departments.map((department) => <div className={styles.department} key={department.title}>
                <h3>{department.title}</h3>
                <ul>{department.children.map((child) => <li key={child}>{child}</li>)}</ul>
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <VisionBooksScene variant="about" />

    <AboutAudience />

    <section className={`${styles.section} ${styles.messageSection}`}>
      <div className={styles.messageInner}>
        <div className={styles.messageLayout}>
          <div className={styles.messageIntro}><div className={styles.sectionHeading}><span className={styles.accent} /><h2>كلمة رئيس مجلس الإدارة</h2></div></div>
          <div className={styles.messageText}>{chairmanMessage.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <strong className={styles.signature}>أ. محمد بن عابد بن سالم القرشي</strong>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.journeySection}`} id="journey">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>مسيرة بناء جمعية رواء</h2></div>
        <ol className={styles.milestones}>{milestones.map((milestone, index) => <li key={`${index}-${milestone}`}><span>{String(index + 1).padStart(2, "0")}</span><p>{milestone}</p></li>)}</ol>
      </div>
    </section>

    <AboutStatistics partnerships={partnerships} />

    <section className={`${styles.section} ${styles.futureSection}`} id="future">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>المستقبل الواعد <small>لجمعية رواء</small></h2></div>
        <div className={styles.futureGrid}>{futurePlans.map((plan, index) => <article key={plan}><span>{String(index + 1).padStart(2, "0")}</span><h3>{plan}</h3></article>)}</div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.partnersSection}`} id="partners">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>شركاء رواء</h2></div>
        <div className={styles.partnersGrid}>
          {partnerLogos.map(({ src, frame, alt }, index) => (
            <div className={styles.partner} key={src}>
              <div className={styles.partnerLogo}>
                <Image
                  src={src}
                  alt={alt ?? `شعار شريك رواء ${index + 1}`}
                  width={280}
                  height={210}
                  sizes="(max-width: 480px) 46vw, (max-width: 760px) 31vw, (max-width: 1100px) 23vw, 20vw"
                  style={frame ? { objectViewBox: frame } : undefined}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>;
}
