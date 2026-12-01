"use client";

import { useState } from "react";

type Kind = "member" | "volunteer" | "careers" | "track";
type Draft = { id: string; kind: Exclude<Kind, "track">; date: string };
type FormData = { name: string; nationalId: string; birthDate: string; gender: string; phone: string; email: string; region: string; city: string; qualification: string; specialization: string; interest: string; experience: string; message: string; consent: boolean };

const information: Record<Exclude<Kind, "track">, { title: string; eyebrow: string; description: string; interest: string; options: string[] }> = {
  member: { title: "انضم كعضو", eyebrow: "عضوية الجمعية", description: "شارك في بناء مبادرات تعزز تماسك الأسرة وتنمية المجتمع.", interest: "مجال المساهمة", options: ["تنمية الأسرة", "التوعية والتثقيف", "الشراكات المجتمعية", "الإدارة والتطوير"] },
  volunteer: { title: "انضم كمتطوع", eyebrow: "التطوع في رواء", description: "امنح وقتك وخبرتك لمبادرات تصنع أثرًا داخل الأسرة.", interest: "مجال التطوع", options: ["تنظيم الفعاليات", "التوعية الأسرية", "التصميم والإعلام", "التدريب", "الدعم الإداري"] },
  careers: { title: "التوظيف", eyebrow: "فرص العمل", description: "عرّفنا بخبرتك واهتماماتك المهنية للعمل في التنمية الأسرية عند توفر فرصة مناسبة.", interest: "المجال المهني", options: ["البرامج والمشاريع", "التدريب والإرشاد", "الإعلام والتواصل", "الإدارة والمالية", "تقنية المعلومات"] },
};

const labels: Record<Exclude<Kind, "track">, string> = { member: "عضوية", volunteer: "تطوع", careers: "توظيف" };
const storageKey = "rawaa-join-drafts";
const empty: FormData = { name: "", nationalId: "", birthDate: "", gender: "", phone: "", email: "", region: "", city: "", qualification: "", specialization: "", interest: "", experience: "", message: "", consent: false };
const stepTitles: Record<Exclude<Kind, "track">, string[]> = {
  member: ["المعلومات الشخصية", "بيانات التواصل", "بيانات الدخول", "البيانات التعليمية والوظيفية", "معلومات إضافية", "المرفقات والمراجعة"],
  volunteer: ["المعلومات الشخصية", "بيانات التواصل", "بيانات الدخول", "معلومات إضافية", "بيانات الموقع", "المرفقات والمراجعة"],
  careers: ["المعلومات الشخصية", "بيانات التواصل", "بيانات الدخول", "البيانات التعليمية", "البيانات الوظيفية", "المرفقات والمراجعة"],
};

function readDrafts(): Draft[] {
  try { return JSON.parse(localStorage.getItem(storageKey) || "[]") as Draft[]; } catch { return []; }
}

export default function JoinFlow({ kind }: { kind: Kind }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(empty);
  const [reference, setReference] = useState("");
  const [lookup, setLookup] = useState("");
  const [found, setFound] = useState<Draft | null | undefined>(undefined);
  const [error, setError] = useState("");
  const detail = kind === "track" ? null : information[kind];

  const update = (field: keyof FormData, value: string | boolean) => setForm((current) => ({ ...current, [field]: value }));
  const next = () => {
    if (step === 0 && (!form.name.trim() || !/^\d{10}$/.test(form.nationalId) || !form.birthDate || !form.gender)) {
      setError("أكملي الاسم ورقم الهوية المكوّن من 10 أرقام وتاريخ الميلاد والجنس."); return;
    }
    if (step === 1 && (!/^\+?[\d\s-]{8,16}$/.test(form.phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))) { setError("أكملي رقم الجوال والبريد الإلكتروني بصورة صحيحة."); return; }
    if (step === 3 && kind !== "volunteer" && (!form.qualification || !form.specialization.trim())) { setError("أكملي المؤهل العلمي والتخصص."); return; }
    if (step === 3 && kind === "volunteer" && (!form.interest || !form.experience.trim())) { setError("اختاري مجال التطوع واكتبي نبذة عن خبرتك."); return; }
    if (step === 4 && kind === "volunteer" && (!form.region.trim() || !form.city.trim())) { setError("أكملي المنطقة والمدينة."); return; }
    if (step === 4 && kind !== "volunteer" && (!form.interest || !form.experience.trim())) { setError("اختاري المجال واكتبي نبذة عن خبرتك."); return; }
    setError(""); setStep((current) => current + 1);
  };
  const save = () => {
    if (kind === "track") return;
    if (!form.consent) { setError("يرجى الموافقة على حفظ رقم مرجعي للطلب على هذا الجهاز."); return; }
    const id = `RW-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const draft: Draft = { id, kind, date: new Date().toISOString() };
    try { localStorage.setItem(storageKey, JSON.stringify([draft, ...readDrafts()].slice(0, 20))); }
    catch { setError("تعذر حفظ الرقم المرجعي في هذا المتصفح. تحققي من إعدادات التخزين وحاولي مجددًا."); return; }
    setError(""); setReference(id);
  };
  const track = () => {
    const id = lookup.trim().toUpperCase();
    setFound(readDrafts().find((draft) => draft.id === id) || null);
  };

  return <>
    <section className="join-hero">
      <div className="section-shell join-hero-inner">
        <div><span className="join-kicker">جمعية رواء للتنمية الأسرية</span><h1>{detail?.title || "متابعة الطلب"}</h1><p>{detail?.description || "راجعي الرقم المرجعي الذي حفظته على هذا الجهاز، وتابعي إتمام التواصل مع الجمعية."}</p></div>
        <div className="join-hero-art" aria-hidden="true"><span /><span /><img src="/logo-transparent.png" alt="" /></div>
      </div>
    </section>
    <section className="join-content"><div className="section-shell join-layout">
      <aside className="join-aside"><span className="join-aside-number">01 / 06</span><h2>خطوة منك،<br /><em>وأثر يمتد.</em></h2><p>نرحب بمن يشاركنا الاهتمام ببناء الأسرة وتمكينها.</p><div className="join-aside-line" /><a href="/join/track/">لديك رقم مرجعي؟ تابعيه هنا ←</a></aside>
      <div className="join-card">
        {kind === "track" ? <>
          <span className="join-card-eyebrow">رقم الطلب</span><h2>متابعة طلب محفوظ</h2>
          <p className="join-card-intro">اكتبي الرقم المرجعي الذي ظهر بعد تجهيز طلبك على هذا المتصفح.</p>
          <div className="join-track-row"><label className="join-field"><span>الرقم المرجعي</span><input value={lookup} onChange={(event) => setLookup(event.target.value)} placeholder="RW-..." dir="ltr" /></label><button type="button" className="join-primary" onClick={track}>بحث عن الطلب</button></div>
          {found === null && <div className="join-notice">لم نجد هذا الرقم على الجهاز الحالي. تأكدي من الرقم أو استخدمي الجهاز الذي حفظتِ عليه الطلب.</div>}
          {found && <div className="join-result"><span>طلب {labels[found.kind]}</span><strong>{found.id}</strong><p>تم تجهيز الطلب محليًا بتاريخ {new Date(found.date).toLocaleDateString("ar-SA")}. لم يُرسل إلى الجمعية بعد؛ أكملي التواصل عبر القنوات الرسمية.</p></div>}
          <div className="join-info-note">المتابعة هنا تخص الأرقام المحفوظة على هذا المتصفح فقط. ستصبح حالة الطلب الفعلية متاحة بعد ربط الموقع بنظام استقبال الطلبات.</div>
        </> : reference ? <>
          <span className="join-card-eyebrow">اكتمل تجهيز النموذج</span><h2>احتفظي بالرقم المرجعي</h2><div className="join-reference" dir="ltr">{reference}</div>
          <p className="join-card-intro">تم حفظ نوع الطلب ورقمه على هذا الجهاز فقط. بيانات النموذج لم تُرسل إلى الجمعية بعد. تواصلي مع رواء عبر قنواتها الرسمية لإتمام التقديم.</p>
          <div className="join-actions"><a className="join-primary" href="https://linktr.ee/Rwa.a" target="_blank" rel="noopener noreferrer">التواصل مع رواء</a><a className="join-secondary" href="/join/track/">متابعة الرقم</a></div>
        </> : <>
          <span className="join-card-eyebrow">{detail?.eyebrow} · المرحلة {step + 1} من 6</span><h2>{stepTitles[kind][step]}</h2>
          <div className="join-progress" aria-label={`الخطوة ${step + 1} من 6`}>{stepTitles[kind].map((title, item) => <span key={title} className={item <= step ? "is-current" : undefined} title={title} />)}</div>
          {step === 0 && <div className="join-fields">
            <label className="join-field"><span>الاسم الكامل *</span><input autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="الاسم كما يظهر في الهوية" /></label>
            <label className="join-field"><span>رقم الهوية *</span><input inputMode="numeric" dir="ltr" maxLength={10} value={form.nationalId} onChange={(event) => update("nationalId", event.target.value.replace(/\D/g, ""))} placeholder="10 أرقام" /></label>
            <label className="join-field"><span>تاريخ الميلاد *</span><input type="date" value={form.birthDate} onChange={(event) => update("birthDate", event.target.value)} /></label>
            <label className="join-field"><span>الجنس *</span><select value={form.gender} onChange={(event) => update("gender", event.target.value)}><option value="">اختاري</option><option>أنثى</option><option>ذكر</option></select></label>
          </div>}
          {step === 1 && <div className="join-fields">
            <label className="join-field"><span>رقم الجوال *</span><input type="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="05xxxxxxxx" /></label>
            <label className="join-field"><span>البريد الإلكتروني *</span><input type="email" autoComplete="email" dir="ltr" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="name@example.com" /></label>
            {kind !== "volunteer" && <><label className="join-field"><span>المنطقة</span><input value={form.region} onChange={(event) => update("region", event.target.value)} placeholder="منطقة مكة المكرمة" /></label><label className="join-field"><span>المدينة</span><input autoComplete="address-level2" value={form.city} onChange={(event) => update("city", event.target.value)} placeholder="مكة المكرمة" /></label></>}
          </div>}
          {step === 2 && <div className="join-stage-note"><strong>بيانات الدخول</strong><p>في النسخة المرتبطة بنظام الطلبات، ستتمكنين من إنشاء بيانات دخول آمنة ومتابعة الطلب من حسابك. هذه الواجهة التجريبية لا تطلب كلمة مرور ولا تنشئ حسابًا قبل تفعيل النظام.</p></div>}
          {step === 3 && kind !== "volunteer" && <div className="join-fields"><label className="join-field"><span>المؤهل العلمي *</span><select value={form.qualification} onChange={(event) => update("qualification", event.target.value)}><option value="">اختاري المؤهل</option><option>ثانوي</option><option>دبلوم</option><option>بكالوريوس</option><option>ماجستير</option><option>دكتوراه</option></select></label><label className="join-field"><span>التخصص *</span><input value={form.specialization} onChange={(event) => update("specialization", event.target.value)} placeholder="مجال الدراسة أو التخصص" /></label></div>}
          {((step === 3 && kind === "volunteer") || (step === 4 && kind !== "volunteer")) && <div className="join-fields join-fields-single">
            <label className="join-field"><span>{detail?.interest} *</span><select value={form.interest} onChange={(event) => update("interest", event.target.value)}><option value="">اختاري المجال</option>{detail?.options.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="join-field"><span>{kind === "careers" ? "المؤهل والخبرات ذات الصلة *" : "مهاراتك وخبرتك أو طريقة مساهمتك *"}</span><textarea rows={4} value={form.experience} onChange={(event) => update("experience", event.target.value)} placeholder="اكتبي نبذة قصيرة" /></label>
            <label className="join-field"><span>ملاحظات إضافية</span><textarea rows={3} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="أي تفاصيل ترغبين بإضافتها" /></label>
          </div>}
          {step === 4 && kind === "volunteer" && <div className="join-fields"><label className="join-field"><span>المنطقة *</span><input value={form.region} onChange={(event) => update("region", event.target.value)} placeholder="منطقة مكة المكرمة" /></label><label className="join-field"><span>المدينة *</span><input autoComplete="address-level2" value={form.city} onChange={(event) => update("city", event.target.value)} placeholder="مكة المكرمة" /></label></div>}
          {step === 5 && <div className="join-review">
            <div><span>الاسم</span><strong>{form.name}</strong></div><div><span>الجوال</span><strong dir="ltr">{form.phone}</strong></div><div><span>البريد</span><strong dir="ltr">{form.email}</strong></div><div><span>المدينة</span><strong>{form.city || "—"}</strong></div><div><span>المجال</span><strong>{form.interest}</strong></div>
            <div className="join-stage-note"><strong>المرفقات</strong><p>سيُتاح رفع الهوية والمستندات المطلوبة بعد ربط نموذج رواء بنظام استقبال آمن. لا ترفعي مستنداتك في هذه النسخة.</p></div>
            <label className="join-consent"><input type="checkbox" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} /><span>أوافق على حفظ رقم مرجعي ونوع الطلب على هذا الجهاز. أدرك أن تجهيز النموذج لا يعني إرساله إلى الجمعية.</span></label>
          </div>}
          {error && <p className="join-error" role="alert">{error}</p>}
          <div className="join-actions">{step > 0 && <button type="button" className="join-secondary" onClick={() => { setError(""); setStep((current) => current - 1); }}>السابق</button>}<button type="button" className="join-primary" onClick={step === 5 ? save : next}>{step === 5 ? "تجهيز رقم مرجعي" : "حفظ ومتابعة"}</button></div>
          <p className="join-info-note">النموذج جاهز للربط بنظام استقبال الطلبات. لا تُحفظ بياناتك الشخصية أو تُرسل أثناء هذه النسخة.</p>
        </>}
      </div>
    </div></section>
  </>;
}
