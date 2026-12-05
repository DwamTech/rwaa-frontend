import type { Metadata } from "next";
import Image from "next/image";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import styles from "./ProgramsPage.module.css";

export const metadata: Metadata = { title: "البرامج والأنشطة | جمعية رواء للتنمية الأسرية" };

const programs = [
  { title: "آفاق واسعة", audience: "الناشئة بالمرحلة الابتدائية", description: "برنامج توعوي تثقيفي يهدف إلى تعزيز القيم وتحصينها ضد الأفكار المتطرفة بطريقة قصصية مشوقة." },
  { title: "فرحة نجاح", audience: "طالبات المرحلة الابتدائية الصفوف العليا", description: "إقامة حفل بمناسبة انتهاء العام الدراسي ومشاركة الأسرة فرحتهم في نجاح بناتهم." },
  { title: "نادي رواء الصيفي الأول", audience: "المرحلة الابتدائية من الصف الرابع إلى الصف السادس", description: "برنامج ثقافي ترفيهي توعوي يهدف إلى تعزيز القيم، وتحصينها ضد الأفكار الهدامة، وتوعية الفئة المستهدفة وتثقيفها من خلال برامج مناسبة لهم، وزيارات ميدانية تعزز فيهم المسؤولية." },
  { title: "رحيق الورد", audience: "الفتيات من عمر 8 - 12", description: "برنامج مهاري فني تربوي للفتيات هدفه بناء بعض القيم من خلال شرح أسماء الله الحسنى وبعض القصص والأنشطة." },
  { title: "الرقابة الواعية", audience: "الأمهات", description: "إعطاء الأمهات آليات وطرق الرقابة والعناية بالأبناء صحيًا ونفسيًا وجسديًا ودينيًا." },
  { title: "خلص الراتب والشهر باقي", audience: "الأمهات", description: "إيجاد مهارة وآلية للصرف المالي في ميزانية الأسرة بحيث تكون الأم قادرة على الادخار وتأمين متطلبات الأسرة وفق الميزانية الموجودة والدخل الثابت للأسرة." },
  { title: "المهتم التربوي في الأسرة", audience: "الآباء", description: "مبادرة تسعى في تطوير نخبة من المهتمين التربويين مع ذوي الرحم في أسرهم بأهم المعارف التربوية والاتجاهات القيمية والمهارات السلوكية." },
  { title: "كي نرتقي", audience: "الشباب من عمر 15 - 20", description: "برنامج تربوي اجتماعي يهدف إلى غرس القيم في المجتمع ومعالجة السلوكيات الخاطئة من خلال ورش العمل واللقاءات والتحديات بين الشباب." },
  { title: "أسرتي فخر الوطن", audience: "آباء وأمهات", description: "أهمية التكافل بين أفراد الأسرة وضرورة زرع القيم في الأبناء." },
  { title: "مسابقة رواء الرمضانية الأولى", audience: null, description: "مسابقة رمضانية تفاعلية تهدف إلى تعزيز المعرفة واستثمار أوقات المشاركين خلال شهر رمضان، من خلال طرح أسئلة يومية عبر منصة إكس، مع تقديم جوائز مالية للفائزين وتحفيزهم على المشاركة والتفاعل المستمر." },
  { title: "مسابقة رواء الرمضانية الثانية", audience: null, description: "مسابقة رمضانية تفاعلية تهدف إلى تعزيز المعرفة واستثمار أوقات المشاركين خلال شهر رمضان، من خلال طرح أسئلة يومية عبر منصة إكس، مع تقديم جوائز مالية للفائزين وتحفيزهم على المشاركة والتفاعل المستمر." },
  { title: "أكاديمية رواء", audience: "الابتدائية - المتوسطة - الثانوية - الجامعية", description: "برنامج رياضي وترفيهي للأولاد، يجمع بين السباحة وكرة القدم والدفاع عن النفس والرحلات، بهدف تنمية اللياقة البدنية والمهارات الرياضية وتعزيز الثقة بالنفس وروح الفريق في بيئة ممتعة وآمنة." },
  { title: "أكاديمية رواء للفتيات", audience: "الابتدائية - المتوسطة - الثانوية", description: "أكاديمية تربوية وتنموية للفتيات، تقدم أنشطة تعليمية وترفيهية ومهارية تساعد على تنمية شخصية الفتاة وتعزيز ثقتها بنفسها واكتشاف مواهبها في بيئة آمنة ومحفزة." },
  { title: "الأم الذكية", audience: "الأمهات", description: "برنامج توعوي وتربوي يهدف إلى تمكين الأمهات من اكتساب المعارف والمهارات اللازمة للتعامل الإيجابي مع الأبناء، وتعزيز دورهن في التربية وبناء أسرة أكثر وعيًا واستقرارًا." },
  { title: "من صنع يدي", audience: "الفتيات", description: "برنامج تنموي إبداعي يهدف إلى تنمية مهارات الفتيات من خلال الأعمال اليدوية والأنشطة التطبيقية، وتعزيز الإبداع والثقة بالنفس واستثمار المهارات في إنتاج أعمال مميزة." },
  { title: "لحظات لا تُنسى", audience: "الفتيات", description: "برنامج توعوي وترفيهي يعزز أهمية الذكريات الجميلة، من خلال أنشطة تفاعلية تخلق لحظات سعيدة لا تُنسى." },
];

const groups = [programs.slice(0, 4), programs.slice(4, 8), programs.slice(8, 12), programs.slice(12, 16)];
const photoPrograms = new Set([1, 3, 4, 7]);

export default function ProgramsPage() {
  return <main className={styles.page}>
    <FloatingHeader />
    <section className={styles.hero} aria-labelledby="programs-title">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>الملف التعريفي</span>
          <h1 id="programs-title">البرامج<br /><span>والأنشطة</span></h1>
          <span className={styles.heroRule} aria-hidden="true" />
          <p>جمعية رواء للتنمية الأسرية</p>
        </div>
        <div className={styles.heroFigure} aria-hidden="true"><span>16</span><span>البرامج والأنشطة</span></div>
      </div>
    </section>

    <nav className={styles.index} aria-label="فهرس البرامج والأنشطة">
      <div className={styles.indexInner}>{programs.map((program, index) => <a href={`#program-${index + 1}`} key={program.title}><span>{String(index + 1).padStart(2, "0")}</span>{program.title}</a>)}</div>
    </nav>

    {groups.map((group, groupIndex) => <section className={`${styles.group} ${groupIndex % 2 ? styles.groupDark : styles.groupLight}`} key={groupIndex} aria-label={`البرامج والأنشطة ${groupIndex * 4 + 1} إلى ${groupIndex * 4 + 4}`}>
      <div className={styles.shell}>
        <div className={styles.groupHeading}><span className={styles.groupRange} dir="ltr">{String(groupIndex * 4 + 1).padStart(2, "0")} — {String(groupIndex * 4 + 4).padStart(2, "0")}</span><h2>البرامج والأنشطة</h2><span className={styles.groupLine} /></div>
        <div className={styles.grid}>{group.map((program, index) => {
          const number = groupIndex * 4 + index + 1;
          return <article className={styles.card} id={`program-${number}`} key={program.title}>
            <div className={`${styles.cardVisual} ${photoPrograms.has(number) ? styles.cardVisualPhoto : styles.cardVisualPoster}`}>
              {photoPrograms.has(number) && <Image className={styles.photoBackdrop} src={`/programs/program-${String(number).padStart(2, "0")}.webp`} alt="" aria-hidden="true" fill sizes="190px" />}
              <Image src={`/programs/program-${String(number).padStart(2, "0")}.webp`} alt={`صورة برنامج ${program.title}`} fill sizes="(max-width: 570px) 90vw, 190px" />
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardTop}><span className={styles.cardNumber}>{String(number).padStart(2, "0")}</span><span className={styles.cardMark} aria-hidden="true"><span /></span></div>
              <div className={styles.cardBody}><h3>{program.title}</h3><p>{program.description}</p></div>
              {program.audience && <div className={styles.audience}><span>المستهدفون</span><strong>{program.audience}</strong></div>}
            </div>
          </article>;
        })}</div>
      </div>
    </section>)}
    <SiteFooter />
  </main>;
}
