"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CmsError } from "@/lib/cms/api";
import { feedbackCategories, feedbackError, sendFeedback, validateFeedback, type FeedbackErrors, type FeedbackField, type FeedbackKind } from "./beneficiary-feedback";
import styles from "./BeneficiaryFeedback.module.css";

const icons = {
  bulb: "M9 18h6m-5 4h4m-5-7a7 7 0 1 1 6 0l-1 3h-4z",
  warning: "M10 4 2 19a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1L14 4a2.2 2.2 0 0 0-4 0Zm2 5v4m0 3h.01",
  person: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  mail: "M3 5h18v14H3zm0 1 9 7 9-7",
  call: "M7 3H3c0 10 8 18 18 18v-4l-5-3-2 2c-3-1-5-3-6-6l2-2z",
  send: "m4 3 17 9-17 9 3-9zm3 9h14",
  lock: "M5 10h14v11H5zm3 0V6a4 4 0 0 1 8 0v4",
  flash: "m13 2-9 12h7l-1 8 10-12h-7z",
  trend: "m3 16 6-6 4 4 7-8m-5 0h5v5",
  check: "m5 12 4 4L19 6",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}

const ratings = [
  ["😞", "سيئ"], ["😐", "مقبول"], ["🙂", "جيد"], ["😊", "جيد جدًا"], ["🤩", "ممتاز"],
];
const highlights = [
  { icon: "lock", title: "سرية البيانات", text: "تُستخدم لمعالجة الطلب" },
  { icon: "flash", title: "متابعة الطلب", text: "يُرجى حفظ الرقم المرجعي" },
  { icon: "trend", title: "تحسين مستمر", text: "الآراء تساعد في تحسين الخدمات" },
] as const;

function RatingCard({ enabled, surveyAvailable }: { enabled: boolean; surveyAvailable: boolean }) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const busy = useRef(false);

  async function submit() {
    if (!enabled || selected < 1 || selected > 5 || busy.current) return;
    busy.current = true;
    setPending(true);
    setError("");
    try {
      setReference(await sendFeedback({ type: "rating", rating: String(selected) }));
    } catch (reason) {
      setError(feedbackError(reason));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return <div className={styles.ratingCard}>
    <h3>كيف كانت تجربة استخدام خدمات رواء؟</h3>
    <p className={styles.ratingIntro}>تساعدنا التقييمات على تحسين خدمات جمعية رواء للتنمية الأسرية.</p>
    {reference ? <div className={`${styles.success} ${styles.ratingSuccess}`} role="status">
      <Icon name="check" /><h4>شكرًا على التقييم</h4><p>رقم المرجع <bdi>{reference}</bdi></p>
    </div> : <>
      <div className={styles.ratings} aria-label="التقييم من 1 إلى 5" role="group" onMouseLeave={() => setHovered(0)}>
        {ratings.map(([emoji, label], index) => {
          const rating = index + 1;
          return <button type="button" key={rating} aria-label={`${label}، ${rating} من 5`} aria-pressed={selected === rating}
            disabled={!enabled || pending} onMouseEnter={() => setHovered(rating)}
            onClick={() => { setSelected(rating); setError(""); }}><span aria-hidden="true">{emoji}</span></button>;
        })}
      </div>
      <p className={styles.ratingLabel} aria-live="polite">{ratings[(hovered || selected) - 1]?.[1] ?? "اختيار التقييم"}</p>
      <button className={styles.ratingSubmit} type="button" disabled={!enabled || !selected || pending} onClick={() => void submit()}>
        {pending ? "جارٍ إرسال التقييم…" : "إرسال التقييم"}
      </button>
      {error && <p className={styles.ratingError} role="alert">{error}</p>}
    </>}
    {surveyAvailable && <Link className={styles.surveyLink} href="/beneficiary-survey/">بدء الاستبيان</Link>}
    <div className={styles.highlights}>
      {highlights.map(({ icon, title, text }) => <div key={icon}>
        <Icon name={icon} /><strong>{title}</strong><span>{text}</span>
      </div>)}
    </div>
  </div>;
}

function FeedbackForms({ enabled }: { enabled: boolean }) {
  const [kind, setKind] = useState<FeedbackKind>("suggestion");
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const [errors, setErrors] = useState<FeedbackErrors>({});
  const [error, setError] = useState("");
  const busy = useRef(false);
  const suggestion = kind === "suggestion";
  const topicIcon = suggestion ? "bulb" : "warning";

  function reset() { setReference(""); setErrors({}); setError(""); }

  function activate(tab: FeedbackKind) {
    if (busy.current || tab === kind) return;
    setKind(tab);
    reset();
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || busy.current) return;
    const tab = event.key === "Home" ? "suggestion" : event.key === "End" ? "complaint"
      : suggestion ? "complaint" : "suggestion";
    event.preventDefault();
    activate(tab);
    document.getElementById(`survey-tab-${tab}`)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || busy.current) return;
    const form = event.currentTarget;
    const email = form.elements.namedItem("email");
    const { fields, errors: nextErrors } = validateFeedback(new FormData(form), kind,
      email instanceof HTMLInputElement && !email.validity.typeMismatch);
    setErrors(nextErrors);
    setError("");
    const first = Object.keys(nextErrors)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    busy.current = true;
    setPending(true);
    try {
      setReference(await sendFeedback({ type: kind, ...fields }));
    } catch (reason) {
      if (reason instanceof CmsError && reason.status === 422) {
        const returned: FeedbackErrors = {};
        for (const key of Object.keys(fields) as FeedbackField[]) {
          if (reason.fields[key]?.length) returned[key] = "يُرجى مراجعة البيانات في هذا الحقل.";
        }
        setErrors(returned);
      }
      setError(feedbackError(reason));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  const control = (name: FeedbackField) => ({ id: `survey-${name}`, name, required: true,
    "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `survey-error-${name}` : undefined });
  const fieldError = (name: FeedbackField) => errors[name] && <small className={styles.fieldError} id={`survey-error-${name}`}>{errors[name]}</small>;

  return <div className={styles.formCard}>
    <div className={styles.tabs} role="tablist" aria-label="نوع الملاحظة">
      {(["suggestion", "complaint"] as const).map((tab) => <button key={tab} type="button" role="tab"
        id={`survey-tab-${tab}`} aria-controls="survey-form-panel" aria-selected={kind === tab} tabIndex={kind === tab ? 0 : -1}
        disabled={pending} onClick={() => activate(tab)} onKeyDown={handleTabKey}>
        <Icon name={tab === "suggestion" ? "bulb" : "warning"} />{tab === "suggestion" ? "اقتراحات" : "شكاوى"}
      </button>)}
    </div>
    <div className={styles.formPanel} role="tabpanel" id="survey-form-panel" aria-labelledby={`survey-tab-${kind}`}>
      {reference ? <div className={styles.success} role="status">
        <Icon name="check" /><h3>{suggestion ? "تم استلام الاقتراح" : "تم استلام الشكوى"}</h3>
        <p>رقم المرجع <bdi>{reference}</bdi></p>
        <button type="button" className={styles.submit} onClick={reset}>إرسال جديد</button>
      </div> : <form key={kind} className={styles.form} noValidate onSubmit={submit} aria-label={suggestion ? "نموذج الاقتراحات" : "نموذج الشكاوى"}>
        <div className={styles.formHeading}><Icon name={topicIcon} /><div>
          <h3>{suggestion ? "تقديم اقتراح" : "تقديم شكوى"}</h3>
          <p>{suggestion ? "تساعدنا الاقتراحات على تطوير خدمات رواء." : "تُراجع الشكوى، وتتم المتابعة عبر بيانات التواصل المرفقة."}</p>
        </div></div>
        <fieldset className={styles.fields} disabled={!enabled || pending}>
          <div className={styles.field}>
            <label htmlFor="survey-name"><Icon name="person" />الاسم</label>
            <input {...control("name")} autoComplete="name" maxLength={255} placeholder="الاسم الكامل" />{fieldError("name")}
          </div>
          <div className={styles.field}>
            <label htmlFor="survey-email"><Icon name="mail" />البريد الإلكتروني</label>
            <input {...control("email")} type="email" dir="ltr" autoComplete="email" maxLength={255} placeholder="name@example.com" />{fieldError("email")}
          </div>
          {!suggestion && <div className={styles.field}>
            <label htmlFor="survey-phone"><Icon name="call" />رقم الجوال</label>
            <input {...control("phone")} type="tel" dir="ltr" autoComplete="tel" maxLength={50} placeholder="05xxxxxxxx" />{fieldError("phone")}
          </div>}
          <div className={styles.field}>
            <label htmlFor="survey-category"><Icon name={topicIcon} />{suggestion ? "مجال الاقتراح" : "نوع الشكوى"}</label>
            <select {...control("category")} defaultValue="">
              <option value="">{suggestion ? "اختيار المجال" : "اختيار نوع الشكوى"}</option>
              {feedbackCategories[kind].map((category) => <option key={category} value={category}>{category === "سلوك الموظفين" ? "التعامل مع فريق العمل" : category}</option>)}
            </select>{fieldError("category")}
          </div>
          <div className={`${styles.field} ${styles.wide}`}>
            <label htmlFor="survey-message"><Icon name={topicIcon} />{suggestion ? "تفاصيل الاقتراح" : "تفاصيل الشكوى"}</label>
            <textarea {...control("message")} rows={4} maxLength={10000} placeholder={suggestion ? "تفاصيل الاقتراح…" : "تفاصيل الشكوى لتسهيل المتابعة…"} />{fieldError("message")}
          </div>
        </fieldset>
        {error && <p className={styles.fieldError} role="alert">{error}</p>}
        <button type="submit" className={styles.submit} disabled={!enabled || pending}>
          <Icon name="send" />{pending ? "جارٍ الإرسال…" : suggestion ? "إرسال الاقتراح" : "تقديم الشكوى"}
        </button>
      </form>}
    </div>
  </div>;
}

export default function BeneficiaryFeedback({ enabled, surveyAvailable }: { enabled: boolean; surveyAvailable: boolean }) {
  return <section className={styles.section} id="survey" aria-labelledby="survey-title">
    <div className="section-shell">
      <header className={styles.heading}><h2 id="survey-title">قياس الرضا عن الخدمات</h2></header>
      {!enabled && <p className={styles.unavailable} role="status">استقبال التقييمات والملاحظات متوقف حاليًا.</p>}
      <div className={styles.layout}><RatingCard enabled={enabled} surveyAvailable={enabled && surveyAvailable} /><FeedbackForms enabled={enabled} /></div>
    </div>
  </section>;
}
