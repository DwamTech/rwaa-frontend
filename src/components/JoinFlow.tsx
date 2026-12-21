"use client";

import { useRef, useState, type FormEvent } from "react";

import { CmsError, cmsRequest } from "@/lib/cms/api";
import { applicationFieldError, applications, totalUploadLimit, type ApplicationKind } from "@/lib/cms/join";

type Kind = ApplicationKind | "track";
type Receipt = { request_number: string; status: string; message: string };
type Values = Record<string, string | File>;
type FieldErrors = Record<string, string>;

const information = {
  member: { title: "طلب عضوية الجمعية العمومية", eyebrow: "عضوية الجمعية", description: "تتيح لك عضوية الجمعية العمومية الإسهام في رسم توجهات الجمعية، والمشاركة في اجتماعاتها والتصويت على قراراتها، دعمًا لرسالتها في تعزيز تماسك الأسرة وتنمية المجتمع. ويخضع قبول الطلب للشروط الواردة في اللائحة الأساسية للجمعية." },
  volunteer: { title: "طلب التطوع", eyebrow: "التطوع في رواء", description: "يتيح التطوع المشاركة بالوقت والخبرة في مبادرات التنمية الأسرية." },
  careers: { title: "التوظيف", eyebrow: "فرص العمل", description: "يسر الجمعية استقبال طلبات الراغبين في العمل في مجال التنمية الأسرية" },
  track: { title: "متابعة الطلب", eyebrow: "رقم الطلب", description: "يمكن متابعة حالة الطلب لدى الجمعية باستخدام الرقم المرجعي." },
};

function TrackingForm() {
  const [lookup, setLookup] = useState("");
  const [found, setFound] = useState<Receipt | null | undefined>(undefined);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const tracking = useRef(false);

  async function track(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (tracking.current) return;
    const number = lookup.trim().toUpperCase();
    setFound(undefined);
    if (!/^[A-Z0-9-]{1,64}$/.test(number)) {
      setError("يُرجى إدخال رقم الطلب كما يظهر في إيصال التقديم.");
      return;
    }
    tracking.current = true;
    setError("");
    setPending(true);
    try {
      const result = await cmsRequest<Receipt>(`/api/public/requests/status?${new URLSearchParams({ request_number: number })}`);
      setFound(result);
    } catch (failure) {
      if (failure instanceof CmsError && failure.status === 404) setFound(null);
      else if (failure instanceof CmsError && failure.status === 429) setError("يُرجى إعادة البحث بعد قليل.");
      else setError("تعذّر التحقق من الطلب. يرجى المحاولة لاحقًا.");
    } finally {
      tracking.current = false;
      setPending(false);
    }
  }

  return <>
    <span className="join-card-eyebrow">رقم الطلب</span>
    <h2>متابعة الطلب</h2>
    <form className="join-track-row" onSubmit={track}>
      <label className={`join-field${error ? " is-invalid" : ""}`}>
        <span>الرقم المرجعي</span>
        <input name="lookup" value={lookup} onChange={(event) => { setLookup(event.target.value); setError(""); }} placeholder="رقم الطلب" dir="ltr" autoComplete="off" aria-invalid={!!error} aria-describedby={error ? "join-lookup-error" : undefined} />
        {error && <small className="join-field-error" id="join-lookup-error">{error}</small>}
      </label>
      <button className="join-primary" type="submit" disabled={pending}>{pending ? "جارٍ البحث…" : "بحث عن الطلب"}</button>
    </form>
    {found === null && <div className="join-notice" role="status">لم نعثر على طلب مطابق لهذا الرقم.</div>}
    {found && <div className="join-result" role="status"><strong dir="ltr">{found.request_number}</strong><p>{found.message}</p></div>}
  </>;
}

function ApplicationForm({ kind }: { kind: ApplicationKind }) {
  const { path, steps } = applications[kind];
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState("");
  const [receipt, setReceipt] = useState<Receipt>();
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const current = steps[step];
  const isReview = step === steps.length - 1;

  function showErrors(issues: FieldErrors, targetStep = step) {
    setErrors(issues);
    setStep(targetStep);
    window.requestAnimationFrame(() => {
      const field = form.current?.elements.namedItem(Object.keys(issues)[0]);
      if (field instanceof HTMLElement) field.focus();
    });
  }

  function update(name: string, value?: string | File) {
    setValues((old) => {
      const next = { ...old };
      if (value === undefined) delete next[name];
      else next[name] = value;
      return next;
    });
    setErrors(({ [name]: _previous, ...rest }) => rest);
  }

  function clearFile(name: string) {
    const field = form.current?.elements.namedItem(name);
    if (field instanceof HTMLInputElement) field.value = "";
    update(name);
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    setNotice("");
    const issues: FieldErrors = {};
    for (const field of current.fields) {
      const message = applicationFieldError(field, values);
      if (message) issues[field.name] = message;
    }
    if (isReview && !accepted) issues.accepted_terms = "يرجى الموافقة قبل إرسال الطلب.";
    if (Object.keys(issues).length) {
      showErrors(issues);
      return;
    }
    setErrors({});
    if (!isReview) {
      setStep(step + 1);
      return;
    }
    const total = Object.values(values).reduce((size, value) => size + (typeof value === "string" ? 0 : value.size), 0);
    if (total > totalUploadLimit) {
      setNotice("الحد الأقصى لإجمالي المرفقات 7 ميجابايت.");
      return;
    }

    const body = new FormData();
    for (const [name, value] of Object.entries(values)) {
      if (typeof value !== "string") body.set(name, value);
      else if (value.trim()) body.set(name, name === "password" || name === "password_confirmation" ? value : value.trim());
    }
    body.set("accepted_terms", "1");
    submitting.current = true;
    setPending(true);
    try {
      const result = await cmsRequest<Receipt>(path, { body });
      if (typeof result.request_number !== "string" || !/^[A-Z0-9-]{1,64}$/.test(result.request_number)) {
        throw new Error("Invalid receipt");
      }
      setReceipt(result);
      setValues({});
      setAccepted(false);
    } catch (failure) {
      if (failure instanceof CmsError && failure.status === 422) {
        const returned: FieldErrors = {};
        for (const [name, [message]] of Object.entries(failure.fields)) {
          if (message) returned[name] = message;
        }
        const first = steps.findIndex(({ fields }) => fields.some(({ name }) => name in returned));
        if (first !== -1 || returned.accepted_terms) showErrors(returned, first === -1 ? steps.length - 1 : first);
        else setNotice("تعذّر قبول بيانات الطلب. يُرجى مراجعة البيانات والمرفقات.");
      } else if (failure instanceof CmsError && failure.status === 429) {
        setNotice("تم تجاوز عدد المحاولات المسموح به. يُرجى إعادة المحاولة لاحقًا.");
      } else if (failure instanceof CmsError && failure.status === 413) {
        setNotice("حجم المرفقات أكبر من الحد المسموح به.");
      } else {
        setNotice("تعذّر تأكيد إرسال الطلب. يُرجى إعادة المحاولة لاحقًا في حال عدم استلام رقم مرجعي.");
      }
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  if (receipt) return <div className="join-result" role="status">
    <h2>تم استلام الطلب</h2>
    <span>رقم الطلب</span>
    <strong dir="ltr">{receipt.request_number}</strong>
    <p>يُرجى الاحتفاظ بالرقم المرجعي لمتابعة الطلب.</p>
    <a className="text-link" href="/join/track/">متابعة الطلب</a>
  </div>;

  return <form ref={form} onSubmit={advance} noValidate aria-busy={pending}>
    <span className="join-card-eyebrow">{information[kind].eyebrow} · المرحلة {step + 1} من {steps.length}</span>
    <h2>{current.title}</h2>
    <div className="join-progress" aria-label={`الخطوة ${step + 1} من ${steps.length}`}>
      {steps.map(({ title }, index) => <span key={title} className={index <= step ? "is-current" : undefined} title={title} />)}
    </div>
    {step === 2 && <p className="join-info-note">اسم المستخدم من 4 إلى 50 حرفًا إنجليزيًا أو رقمًا. كلمة المرور 8 أحرف على الأقل وتحتوي على حرف ورقم.</p>}
    {isReview && <div className="join-stage-note">
      <strong>{String(values.full_name ?? "")}</strong>
      <p>الحد الأقصى 2 ميجابايت لكل ملف و7 ميجابايت لجميع الملفات.</p>
    </div>}
    <div className="join-fields">
      {current.fields.map((field) => {
        const value = values[field.name];
        const error = errors[field.name];
        const errorId = `join-error-${field.name}`;
        const props = { name: field.name, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined, required: !field.optional };
        const text = typeof value === "string" ? value : "";
        return <div className="join-field-group" key={field.name}>
          <label className={`join-field${error ? " is-invalid" : ""}`}>
            <span>{field.label}{field.optional ? " (اختياري)" : " *"}</span>
            {field.choices ? <select {...props} value={text} onChange={(event) => update(field.name, event.target.value)}>
              <option value="">يرجى الاختيار</option>
              {field.choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select> : field.type === "file" ? <input {...props} type="file" accept={field.accept} onChange={(event) => update(field.name, event.target.files?.[0])} />
              : field.type === "textarea" ? <textarea {...props} value={text} maxLength={field.maxLength} rows={4} onChange={(event) => update(field.name, event.target.value)} />
              : <input {...props} type={field.type ?? "text"} dir={["account_username", "national_id"].includes(field.name) || ["tel", "password", "email"].includes(field.type ?? "") ? "ltr" : undefined}
                  inputMode={field.name === "national_id" ? "numeric" : undefined} maxLength={field.maxLength} autoComplete={field.autoComplete}
                  value={text} onChange={(event) => update(field.name, event.target.value)} />}
            {field.type === "file" && <small dir="ltr">{field.accept?.replaceAll(".", "").replaceAll(",", " / ").toUpperCase()}</small>}
            {error && <small className="join-field-error" id={errorId}>{error}</small>}
          </label>
          {field.type === "file" && value instanceof File && <div className="join-file-selection">
            <bdi>{value.name}</bdi>
            <button type="button" onClick={() => clearFile(field.name)}>إزالة</button>
          </div>}
        </div>;
      })}
    </div>
    {isReview && <label className={`join-consent${errors.accepted_terms ? " is-invalid" : ""}`}>
      <input name="accepted_terms" type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} aria-invalid={!!errors.accepted_terms} aria-describedby={errors.accepted_terms ? "join-terms-error" : undefined} />
      <span>قرأت سياسة الخصوصية وأوافق على إرسال الطلب.</span>
      {errors.accepted_terms && <small className="join-field-error" id="join-terms-error">{errors.accepted_terms}</small>}
    </label>}
    {notice && <p className="join-error" role="alert">{notice}</p>}
    <div className="join-actions">
      {step > 0 && <button type="button" className="join-secondary" onClick={() => { setErrors({}); setNotice(""); setStep(step - 1); }} disabled={pending}>السابق</button>}
      <button className="join-primary" type="submit" disabled={pending}>{pending ? "جارٍ الإرسال…" : isReview ? "إرسال الطلب" : "متابعة"}</button>
    </div>
  </form>;
}

export default function JoinFlow({ kind, intakeEnabled }: { kind: Kind; intakeEnabled: boolean }) {
  const detail = information[kind];
  return <>
    <section className="join-hero">
      <div className="section-shell join-hero-inner">
        <div><span className="join-kicker">جمعية رواء للتنمية الأسرية</span><h1>{detail.title}</h1><p>{detail.description}</p></div>
        <div className="join-hero-art" aria-hidden="true"><span /><span /><img src="/logo-transparent.png" alt="" /></div>
      </div>
    </section>
    <section className="join-content"><div className="section-shell join-layout">
      <aside className="join-aside"><span className="join-aside-number">01 / 06</span><h2>خطوة نحو<br /><em>أثر يمتد.</em></h2><p>نرحب بمن يشاركنا الاهتمام ببناء الأسرة وتمكينها.</p><div className="join-aside-line" /></aside>
      <div className="join-card">
        {kind === "track" ? <TrackingForm /> : intakeEnabled ? <ApplicationForm key={kind} kind={kind} /> : <p className="join-notice" role="status">
          استقبال الطلبات والمرفقات غير متاح حاليًا. يمكن <a href="/contact/">التواصل مع الجمعية</a> أو <a href="/join/track/">متابعة طلب سابق</a>.
        </p>}
      </div>
    </div></section>
  </>;
}
