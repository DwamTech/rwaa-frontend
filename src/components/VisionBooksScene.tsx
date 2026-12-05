"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { goals as aboutGoals, values as aboutValues } from "./aboutContent";

const chapters = [
  {
    number: "01",
    title: "الرؤية",
    text: "أنموذج ملهم لبناء مجتمع مكي حيوي بخدمات أسرية نوعية ومستدامة.",
    tone: "teal",
  },
  {
    number: "02",
    title: "الرسالة",
    text: "جمعية غير ربحية لبناء الأسرة المكية وتمكينها لمواطنة مسؤولة ببرامج متخصصة وفريق عمل متخصص.",
    tone: "amber",
  },
  {
    number: "03",
    title: "الأهداف",
    goals: [
      "وقاية الأسرة من الأفكار والممارسات السلبية.",
      "المساهمة في بناء القيم في الأسرة وتحصينها ضد الأفكار المتطرفة.",
      "تقديم الاستشارات الأسرية والزوجية.",
      "تثقيف الوالدين في المجال الأسري وتربية الأبناء.",
      "إجراء الدراسات والبحوث حول المشكلات الأسرية وطرق علاجها.",
    ],
    tone: "sand",
  },
] as const;

const aboutChapters = [
  chapters[0],
  chapters[1],
  { number: "03", title: "الأهداف", goals: aboutGoals, tone: "sand" },
  { number: "04", title: "القيم", values: aboutValues, tone: "values" },
] as const;

function RisingWords({ text }: { text: string }) {
  return <span className="vision-rising-words" aria-label={text}>{text.split(" ").map((word, index) => <span className="vision-rising-word" aria-hidden="true" style={{ "--word-delay": `${index * 85}ms` } as CSSProperties} key={`${word}-${index}`}>{word}</span>)}</span>;
}

function OpenBook({ title }: { title: string }) {
  return <div className="vision-open-book" aria-hidden="true">
    <img className="vision-book-open-photo" src="/vision-open-book.webp" alt="" />
    <span className="vision-book-flutter vision-book-flutter-one" />
    <span className="vision-book-flutter vision-book-flutter-two" />
    <span className="vision-book-flutter vision-book-flutter-three" />
    <span className="vision-book-flutter vision-book-flutter-four" />
    <span className="vision-book-flutter vision-book-flutter-five" />
    <span className="vision-book-glyphs">{Array.from(title).map((letter, index, letters) => <span className="vision-book-glyph" style={{ "--glyph-x": `${((letters.length - 1) / 2 - index) * 25}px`, "--glyph-mid-x": `${((letters.length - 1) / 2 - index) * 16}px`, "--glyph-delay": `${index * 20}ms` } as CSSProperties} key={`${letter}-${index}`}>{letter}</span>)}</span>
  </div>;
}

export default function VisionBooksScene({ variant = "home" }: { variant?: "home" | "about" }) {
  const isAbout = variant === "about";
  const libraryRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const library = libraryRef.current;
    if (!library) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(library);
    return () => observer.disconnect();
  }, []);

  return <section className={`vision-scene${isAbout ? " vision-scene-about" : ""}${visible ? " is-visible" : ""}`} id={isAbout ? "direction" : "focus"} aria-labelledby={isAbout ? "vision-about-title" : "vision-scene-title"}>
    <img className="vision-scene-photo" src="/vision-family-reading-covered.webp" alt="أب وأم يقرآن كتابًا مفتوحًا لطفليهما في المنزل" loading="lazy" />
    <div className="vision-scene-glow" aria-hidden="true" />
    {!isAbout && <div className="section-shell vision-scene-intro">
      <div className="vision-scene-heading">
        {/* <span className="vision-scene-kicker">من كتاب رواء</span> */}
        <h2 id="vision-scene-title">من البيت تبدأ <em>حكاية الأثر</em></h2>
        <p>نقرأ مع الأسرة صفحة اليوم، ونكتب معها مستقبلًا أكثر وعيًا وتماسكًا. في كل فصل من حكايتنا رؤية تقودنا، ورسالة نعمل بها، وأهداف تتحول إلى أثر.</p>
        <span className="vision-scene-rule" aria-hidden="true" />
      </div>
    </div>}

    <div ref={libraryRef} className="section-shell vision-library" aria-label={isAbout ? "رؤية الجمعية ورسالتها وأهدافها وقيمها" : "رؤية الجمعية ورسالتها وأهدافها"}>
      {isAbout ? <h2 className="vision-about-title" id="vision-about-title">رؤيتنا ورسالتنا وأهدافنا وقيمنا</h2> : <div className="vision-library-heading"><span>ثلاثة فصول تصنع الأثر</span><i aria-hidden="true" /></div>}
      <div className="vision-books-grid">
        {(isAbout ? aboutChapters : chapters).map((chapter, index) => <article className={`vision-chapter vision-chapter-${chapter.tone}`} style={{ "--chapter-delay": `${index * (isAbout ? 1.65 : 2.85)}s` } as CSSProperties} key={chapter.title}>
          <div className="vision-chapter-light" aria-hidden="true" />
          <div className="vision-chapter-copy">
            {/* <span className="vision-chapter-number">{chapter.number} / رواء</span> */}
            <h3><RisingWords text={chapter.title} /></h3>
            {"text" in chapter ? <p><RisingWords text={isAbout ? chapter.text.replace(/\.$/, "") : chapter.text} /></p> : <ul>{("goals" in chapter ? chapter.goals : chapter.values).map((item, itemIndex) => <li style={{ "--goal-delay": `${itemIndex * (isAbout ? 130 : 170)}ms` } as CSSProperties} key={item}>{item}</li>)}</ul>}
          </div>
          <OpenBook title={chapter.title} />
        </article>)}
      </div>
    </div>
  </section>;
}
