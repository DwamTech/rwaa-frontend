import type { Metadata } from "next";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = { title: "البرامج والأنشطة | جمعية رواء للتنمية الأسرية" };

const programs = [
  { title: "آفاق واسعة", audience: "الناشئة", text: "برنامج توعوي يعزز القيم ويقدّم المعرفة للناشئة بأسلوب قصصي مشوق." },
  { title: "نادي رواء الصيفي", audience: "الأبناء", text: "أنشطة تربوية وترفيهية وزيارات ميدانية تعزز المسؤولية والوعي." },
  { title: "الرقابة الواعية", audience: "الأمهات", text: "معارف وأدوات تساعد الأمهات على العناية بالأبناء ومتابعتهم بوعي." },
  { title: "المهتم التربوي في الأسرة", audience: "الآباء", text: "مبادرة تطور المعارف التربوية والمهارات السلوكية داخل الأسرة." },
  { title: "أكاديمية رواء", audience: "الأبناء", text: "أنشطة رياضية وترفيهية تنمي الثقة بالنفس واللياقة وروح الفريق." },
  { title: "الأم الذكية", audience: "الأمهات", text: "برنامج توعوي وتربوي يدعم التربية الإيجابية وبناء أسرة أكثر وعيًا واستقرارًا." },
];

export default function ProgramsPage() {
  return <main className="programs-page"><FloatingHeader />
    <section className="join-hero"><div className="section-shell join-hero-inner"><div><span className="join-kicker">من مبادرات رواء</span><h1>البرامج والأنشطة</h1><p>مساحات للتعلم والمشاركة، صُممت لتدعم الأسرة في مراحلها المختلفة.</p></div><div className="join-hero-art" aria-hidden="true"><span /><span /><img src="/logo-transparent.png" alt="" /></div></div></section>
    <section className="programs-content"><div className="section-shell"><div className="programs-heading"><span>من الملف التعريفي للجمعية</span><h2>برامج تصنع أثرًا داخل الأسرة</h2></div><div className="programs-grid">{programs.map((program, index) => <article className="program-card" key={program.title}><span className="program-number">{String(index + 1).padStart(2, "0")}</span><span className="program-audience">{program.audience}</span><h3>{program.title}</h3><p>{program.text}</p></article>)}</div><a className="programs-profile-link" href="/documents/intro.pdf" target="_blank" rel="noopener noreferrer">اطلعي على جميع البرامج في الملف التعريفي ←</a></div></section>
    <SiteFooter />
  </main>;
}
