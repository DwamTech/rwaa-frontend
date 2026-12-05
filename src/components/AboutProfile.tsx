import Image from "next/image";
import {
  board, chairmanMessage, departments, familyReferences, futurePlans,
  generalAssembly, goals, milestones, quotes, statistics, story, values, views,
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

export default function AboutProfile() {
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
          <div className={styles.storyWords}><span>تاريخ يذكر</span><span>واقع معاش</span><span>مستقبل واعد</span></div>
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
        <div className={styles.subsectionHeading}><h2 id="board-title">أعضاء مجلس الإدارة</h2></div>
        <div className={styles.boardGrid}>
          {board.map((member) => <article className={styles.boardCard} key={member.name}><span>{member.role}</span><h3>{member.name}</h3></article>)}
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
              <span>الجمعية العمومية</span><span>مجلس الإدارة</span><span>المدير التنفيذي</span>
            </div>
            <div className={styles.orgSupport}><span>سكرتير تنفيذي</span><span>الجودة والتطوير</span></div>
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

    <section className={`${styles.section} ${styles.directionSection}`} id="direction">
      <div className={styles.shell}>
        <div className={styles.directionLead}>
          <article><span>رؤيتنا</span><p>أنموذج ملهم لبناء مجتمع مكي حيوي بخدمات أسرية نوعية ومستدامة</p></article>
          <article><span>رسالتنا</span><p>جمعية غير ربحية لبناء الأسرة المكية وتمكينها لمواطنة مسؤولة ببرامج متخصصة وفريق عمل متخصص</p></article>
        </div>
        <div className={styles.goalsValues}>
          <div><h2>أهدافنا</h2><ol>{goals.map((goal, index) => <li key={goal}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{goal}</li>)}</ol></div>
          <div><h2>قيمنا</h2><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></div>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.audienceSection}`}>
      <div className={`${styles.shell} ${styles.audienceLayout}`}>
        <div><span className={styles.smallLabel}>الفئة المستهدفة</span><h2>الأسر بمنطقة مكة المكرمة</h2></div>
        <div className={styles.audienceNumber}><span>عدد الأسر بمنطقة مكة المكرمة</span><strong>2,134,312</strong><span>أسرة</span><small>وزارة الاقتصاد والتخطيط</small></div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.messageSection}`}>
      <div className={styles.messageInner}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>كلمة رئيس مجلس الإدارة</h2></div>
        <div className={styles.messageText}>{chairmanMessage.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <strong className={styles.signature}>أ. محمد بن عابد بن سالم القرشي</strong>
      </div>
    </section>

    <section className={`${styles.section} ${styles.journeySection}`} id="journey">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>مسيرة بناء جمعية رواء</h2></div>
        <ol className={styles.milestones}>{milestones.map((milestone, index) => <li key={`${index}-${milestone}`}><span>{String(index + 1).padStart(2, "0")}</span><p>{milestone}</p></li>)}</ol>
      </div>
    </section>

    <section className={`${styles.section} ${styles.numbersSection}`} id="numbers">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>الإحصائيات العامة</h2></div>
        <div className={styles.statsGrid}>{statistics.map((stat) => <article key={stat.label}><strong>{stat.number}</strong><span>{stat.label}</span></article>)}</div>
        <div className={styles.viewsPanel}><h3>عدد المشاهدات</h3><div>{views.map((view) => <article key={view.network}><span>{view.network}</span><strong>{view.number}</strong></article>)}</div></div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.futureSection}`} id="future">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>المستقبل الواعد <small>لجمعية رواء</small></h2></div>
        <div className={styles.futureGrid}>{futurePlans.map((plan, index) => <article key={plan}><span>{String(index + 1).padStart(2, "0")}</span><h3>{plan}</h3></article>)}</div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.partnersSection}`} id="partners">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}><span className={styles.accent} /><h2>شركاء رواء</h2></div>
        <div className={styles.partnersGrid}>{Array.from({ length: 14 }, (_, index) => <div className={styles.partner} key={index}><Image src={`/about/assets/partner-${index + 1}.webp`} alt={`شعار شريك رواء ${index + 1}`} width={280} height={210} sizes="(max-width: 600px) 42vw, 18vw" /></div>)}</div>
      </div>
    </section>
  </>;
}
