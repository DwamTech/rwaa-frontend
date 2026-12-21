"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CmsError, cmsRequest } from "@/lib/cms/api";
import type { SurveyDefinition } from "@/lib/cms/beneficiary-survey";
import styles from "./survey.module.css";

const steps = [
  "معلومات المجيب",
  "تقييم الأكاديمية",
  "الرضا العام",
  "الآراء والمقترحات",
];

function newSubmissionKey() {
  // getRandomValues is also available during local HTTP testing.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, (value) =>
    value.toString(16).padStart(2, "0"),
  ).join("");
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export default function SurveyForm({
  definition,
}: {
  definition: SurveyDefinition;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [stages, setStages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [reference, setReference] = useState("");
  const [pending, setPending] = useState(false);
  const key = useRef("");
  const busy = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const alert = useRef<HTMLDivElement>(null);
  const email = useRef<HTMLInputElement>(null);

  function update(name: string, value: string) {
    setAnswers((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function changeStep(next: number) {
    setStep(next);
    setErrors({});
    setFailure("");
    requestAnimationFrame(() => heading.current?.focus());
  }

  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || reference) return;
    const missing: Record<string, string> = {};
    const required =
      step === 0
        ? ["role", "duration"]
        : step === 1
          ? Object.keys(definition.ratings).map((name) => `ratings.${name}`)
          : step === 2
            ? ["recommendation", "continuation"]
            : [];
    for (const field of required) {
      if (answers[field] === undefined) missing[field] = "اختر إجابة.";
    }
    if (step === 0) {
      if (!email.current?.validity.valid)
        missing.email = "أدخل بريدًا إلكترونيًا صحيحًا.";
      if (!stages.length) missing.stages = "اختر مرحلة دراسية واحدة على الأقل.";
    }
    if (Object.keys(missing).length) {
      setErrors(missing);
      requestAnimationFrame(() => alert.current?.focus());
      return;
    }
    if (step < steps.length - 1) {
      changeStep(step + 1);
      return;
    }

    busy.current = true;
    setPending(true);
    setFailure("");
    key.current ||= newSubmissionKey();
    const body = new FormData();
    body.set("submission_key", key.current);
    for (const [name, value] of Object.entries(answers)) {
      body.set(
        name.includes(".") ? name.replace(/\.(.+)$/, "[$1]") : name,
        value,
      );
    }
    stages.forEach((stage) => body.append("stages[]", stage));
    try {
      const result = await cmsRequest<{ reference?: string }>(
        "/api/public/beneficiary-surveys",
        { body },
      );
      if (!result.reference || !/^SRV-[0-9A-Z]{26}$/.test(result.reference))
        throw new Error("Missing survey reference");
      setReference(result.reference);
      setAnswers({});
      setStages([]);
      requestAnimationFrame(() => heading.current?.focus());
    } catch (error) {
      if (error instanceof CmsError && error.status === 422) {
        const fields = Object.keys(error.fields);
        const first = fields[0] ?? "";
        const target = /^(email|role|stages|duration)/.test(first)
          ? 0
          : first.startsWith("ratings")
            ? 1
            : /^(recommendation|continuation)/.test(first)
              ? 2
              : 3;
        setStep(target);
        setErrors(
          Object.fromEntries(
            fields.map((field) => [
              field.startsWith("stages.") ? "stages" : field,
              field === "submission_key"
                ? error.fields[field][0]
                : "راجع الإجابة للتأكد من استيفاء شروط الحقل.",
            ]),
          ),
        );
        setFailure(
          first === "submission_key"
            ? error.fields[first][0]
            : "راجع الإجابات المحددة قبل إعادة الإرسال.",
        );
      } else {
        setFailure(
          error instanceof CmsError && error.status === 429
            ? "تمت محاولات كثيرة. جرّب بعد قليل."
            : error instanceof CmsError && error.status === 404
              ? "الاستبيان غير متاح حاليًا."
              : "تعذّر تأكيد الاستلام. يمكنك المحاولة مرة أخرى.",
        );
      }
      requestAnimationFrame(() => alert.current?.focus());
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  function choices(
    name: string,
    label: string,
    options: Record<string, string>,
    multiple = false,
  ) {
    return (
      <fieldset
        key={name}
        className={styles.group}
        aria-describedby={errors[name] ? `survey-error-${name}` : undefined}
      >
        <legend>{label}</legend>
        <div className={styles.choices}>
          {Object.entries(options).map(([value, text]) => (
            <label key={value}>
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={value}
                checked={
                  multiple ? stages.includes(value) : answers[name] === value
                }
                onChange={(event) => {
                  if (!multiple) return update(name, value);
                  setStages((current) =>
                    event.target.checked
                      ? [...current, value]
                      : current.filter((item) => item !== value),
                  );
                  setErrors((current) => ({ ...current, stages: "" }));
                }}
              />
              <span>{text}</span>
            </label>
          ))}
        </div>
        {errors[name] && (
          <p className={styles.error} id={`survey-error-${name}`}>
            {errors[name]}
          </p>
        )}
      </fieldset>
    );
  }

  if (reference)
    return (
      <section className={styles.card} dir="rtl">
        <h2 ref={heading} tabIndex={-1}>
          شكرًا لمشاركتك
        </h2>
        <p role="status">
          تم استلام استبانتك. الرقم المرجعي{" "}
          <strong>
            <bdi>{reference}</bdi>
          </strong>
        </p>
        <Link className={styles.primary} href="/#survey">
          العودة إلى الرئيسية
        </Link>
      </section>
    );

  return (
    <section className={styles.card} dir="rtl" aria-label="نموذج الاستبانة">
      <ol className={styles.progress} aria-label="مراحل الاستبانة">
        {steps.map((title, index) => (
          <li
            key={title}
            aria-current={step === index ? "step" : undefined}
            data-complete={step > index}
          >
            <span>{index + 1}</span> {title}
          </li>
        ))}
      </ol>
      <h2 ref={heading} tabIndex={-1}>
        {steps[step]}
      </h2>
      <p className={styles.help}>
        المرحلة {step + 1} من {steps.length}.{" "}
        {step === 0
          ? "البريد الإلكتروني اختياري، وباقي الحقول إلزامية."
          : step < 3
          ? "جميع الحقول في هذه المرحلة إلزامية."
          : "جميع الحقول في هذه المرحلة اختيارية."}
      </p>
      <form noValidate onSubmit={advance}>
        <fieldset className={styles.fields} disabled={pending}>
          {step === 0 && (
            <>
              <label className={styles.textField}>
                {definition.labels.email} (اختياري)
                <input
                  ref={email}
                  type="email"
                  name="email"
                  maxLength={254}
                  dir="ltr"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? "survey-error-email" : undefined
                  }
                  value={answers.email ?? ""}
                  onChange={(event) => update("email", event.target.value)}
                />
              </label>
              {errors.email && (
                <p className={styles.error} id="survey-error-email">
                  {errors.email}
                </p>
              )}
              {choices("role", definition.labels.role, definition.options.role)}
              {choices(
                "stages",
                definition.labels.stages,
                definition.options.stages,
                true,
              )}
              {choices(
                "duration",
                definition.labels.duration,
                definition.options.duration,
              )}
            </>
          )}
          {step === 1 &&
            Object.entries(definition.ratings).map(([name, label]) =>
              choices(`ratings.${name}`, label, definition.options.ratings),
            )}
          {step === 2 &&
            ["recommendation", "continuation"].map((name) =>
              choices(name, definition.labels[name], definition.options[name]),
            )}
          {step === 3 && (
            <>
              {Object.entries(definition.comments).map(([name, label]) => {
                const field = `comments.${name}`;
                return (
                  <label className={styles.textField} key={name}>
                    {label}
                    <textarea
                      rows={3}
                      maxLength={definition.text_limit}
                      name={field}
                      value={answers[field] ?? ""}
                      onChange={(event) => update(field, event.target.value)}
                    />
                    {errors[field] && (
                      <span className={styles.error}>{errors[field]}</span>
                    )}
                  </label>
                );
              })}
            </>
          )}
        </fieldset>
        {(failure || Object.values(errors).some(Boolean)) && (
          <div ref={alert} tabIndex={-1} role="alert" className={styles.notice}>
            {failure || "يرجى إكمال الحقول المحددة في هذه المرحلة."}
          </div>
        )}
        <div className={styles.actions}>
          {step > 0 && (
            <button
              type="button"
              disabled={pending}
              className={styles.secondary}
              onClick={() => changeStep(step - 1)}
            >
              السابق
            </button>
          )}
          <button
            className={styles.primary}
            type="submit"
            disabled={pending}
            aria-busy={pending}
          >
            {pending
              ? "جارٍ إرسال الاستبيان…"
              : step === 3
                ? "إرسال الاستبيان"
                : "التالي"}
          </button>
        </div>
      </form>
    </section>
  );
}
