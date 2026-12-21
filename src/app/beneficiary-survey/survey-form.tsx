"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { CmsError, cmsRequest } from "@/lib/cms/api";
import type { SurveyDefinition } from "@/lib/cms/beneficiary-survey";
import styles from "./survey.module.css";

const academySteps = [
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
  const association = definition.version === "association_v2";
  const steps = definition.steps ?? academySteps;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selections, setSelections] = useState<Record<string, string[]>>({});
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
        ? ["role", association ? "age_group" : "duration"]
        : step === 1
          ? Object.keys(definition.ratings).map((name) => `ratings.${name}`)
          : step === 2
            ? [
                ...(association ? ["overall"] : []),
                "recommendation",
                "continuation",
              ]
            : [];
    for (const field of required) {
      if (answers[field] === undefined) missing[field] = "اختر إجابة.";
    }
    if (step === 0) {
      if (!association && !email.current?.validity.valid)
        missing.email = "أدخل بريدًا إلكترونيًا صحيحًا.";
      if (association && !selections.programs?.length)
        missing.programs = "اختر برنامجًا واحدًا على الأقل.";
      if (!association && !selections.stages?.length)
        missing.stages = "اختر مرحلة دراسية واحدة على الأقل.";
    }
    if (association && step === 3 && answers.phone?.trim()) {
      const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";
      const raw = answers.phone
        .trim()
        .replace(/[٠-٩۰-۹]/g, (digit) => String(digits.indexOf(digit) % 10));
      const normalized = raw.replace(/[\s().-]/g, "");
      if (
        !/^(?:0|\+966|00966|966)?5[0-9]{8}$/.test(normalized) ||
        (/[()]/.test(raw) && !/^[^()]*\([^()]+\)[^()]*$/.test(raw))
      )
        missing.phone = "أدخل رقم جوال سعوديًا صحيحًا.";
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
    if (definition.version) body.set("version", definition.version);
    for (const [name, value] of Object.entries(answers)) {
      if (name === "other_topic" && !selections.topics?.includes("other"))
        continue;
      body.set(
        name.includes(".") ? name.replace(/\.(.+)$/, "[$1]") : name,
        value,
      );
    }
    Object.entries(selections).forEach(([name, values]) => {
      values.forEach((value) => body.append(`${name}[]`, value));
    });
    try {
      const result = await cmsRequest<{ reference?: string }>(
        "/api/public/beneficiary-surveys",
        { body },
      );
      if (!result.reference || !/^SRV-[0-9A-Z]{26}$/.test(result.reference))
        throw new Error("Missing survey reference");
      setReference(result.reference);
      setAnswers({});
      setSelections({});
      requestAnimationFrame(() => heading.current?.focus());
    } catch (error) {
      if (error instanceof CmsError && error.status === 422) {
        const fields = Object.keys(error.fields);
        const first = fields[0] ?? "";
        const target = /^(email|role|stages|duration|age_group|programs)/.test(
          first,
        )
          ? 0
          : first.startsWith("ratings")
            ? 1
            : /^(overall|recommendation|continuation)/.test(first)
              ? 2
              : 3;
        setStep(target);
        setErrors(
          Object.fromEntries(
            fields.map((field) => [
              /^(stages|programs|topics)\./.test(field)
                ? field.split(".")[0]
                : field,
              ["submission_key", "version"].includes(field)
                ? error.fields[field][0]
                : "راجع الإجابة للتأكد من استيفاء شروط الحقل.",
            ]),
          ),
        );
        setFailure(
          ["submission_key", "version"].includes(first)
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
    scale = false,
  ) {
    const helpKey = name.replace(/^ratings\./, "");
    const help =
      name === "overall" && scale ? undefined : definition.help?.[helpKey];
    const current = selections[name] ?? [];
    const limit = name === "topics" ? definition.max_topics : undefined;
    const score = Object.entries(options);
    return (
      <fieldset
        key={name}
        className={styles.group}
        aria-describedby={
          [
            help && `survey-help-${name}`,
            errors[name] && `survey-error-${name}`,
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
      >
        <legend>{label}</legend>
        {help && (
          <p id={`survey-help-${name}`} className={styles.fieldHelp}>
            {help}
          </p>
        )}
        {scale && (
          <div className={styles.scaleEnds}>
            <span>{score[0]?.[1]}</span>
            <span>{score.at(-1)?.[1]}</span>
          </div>
        )}
        <div
          className={
            scale ? `${styles.choices} ${styles.scale}` : styles.choices
          }
        >
          {score.map(([value, text]) => (
            <label key={value}>
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={value}
                checked={
                  multiple ? current.includes(value) : answers[name] === value
                }
                aria-label={
                  scale && value !== text ? `${value}، ${text}` : undefined
                }
                disabled={
                  limit !== undefined &&
                  current.length >= limit &&
                  !current.includes(value)
                }
                onChange={(event) => {
                  if (!multiple) return update(name, value);
                  const checked = event.target.checked;
                  setSelections((previous) => {
                    const selected = previous[name] ?? [];
                    if (
                      checked &&
                      limit !== undefined &&
                      selected.length >= limit
                    )
                      return previous;
                    return {
                      ...previous,
                      [name]: checked
                        ? [...selected, value]
                        : selected.filter((item) => item !== value),
                    };
                  });
                  setErrors((previous) => ({ ...previous, [name]: "" }));
                }}
              />
              <span>{scale ? value : text}</span>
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
      {step === 0 && definition.note && (
        <p className={styles.help}>{definition.note}</p>
      )}
      {!!definition.introductions?.[step] && (
        <p className={styles.help}>{definition.introductions[step]}</p>
      )}
      <p className={styles.help}>
        المرحلة {step + 1} من {steps.length}.{" "}
        {step === 0 && !association
          ? "البريد الإلكتروني اختياري، وباقي الحقول إلزامية."
          : step < 3
            ? "جميع الحقول في هذه المرحلة إلزامية."
            : "جميع الحقول في هذه المرحلة اختيارية."}
      </p>
      <form noValidate onSubmit={advance}>
        <fieldset className={styles.fields} disabled={pending}>
          {step === 0 && association && (
            <>
              {choices("role", definition.labels.role, definition.options.role)}
              {choices(
                "age_group",
                definition.labels.age_group,
                definition.options.age_group,
              )}
              {choices(
                "programs",
                definition.labels.programs,
                definition.options.programs,
                true,
              )}
            </>
          )}
          {step === 0 && !association && (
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
              choices(
                `ratings.${name}`,
                label,
                definition.options.ratings,
                false,
                association,
              ),
            )}
          {step === 2 && (
            <>
              {association &&
                choices(
                  "overall",
                  definition.labels.overall,
                  definition.options.ratings,
                  false,
                  true,
                )}
              {choices(
                "recommendation",
                definition.labels.recommendation,
                definition.options.recommendation,
                false,
                association,
              )}
              {choices(
                "continuation",
                definition.labels.continuation,
                definition.options.continuation,
              )}
            </>
          )}
          {step === 3 && (
            <>
              {association &&
                choices(
                  "topics",
                  definition.labels.topics,
                  definition.options.topics,
                  true,
                )}
              {association && selections.topics?.includes("other") && (
                <label className={styles.textField}>
                  {definition.labels.other_topic}
                  <input
                    name="other_topic"
                    maxLength={500}
                    value={answers.other_topic ?? ""}
                    onChange={(event) =>
                      update("other_topic", event.target.value)
                    }
                  />
                  {errors.other_topic && (
                    <span className={styles.error}>{errors.other_topic}</span>
                  )}
                </label>
              )}
              {Object.entries(definition.comments).map(([name, label]) => {
                const field = `comments.${name}`;
                return (
                  <label className={styles.textField} key={name}>
                    {label}
                    {definition.help?.[name] && (
                      <span className={styles.fieldHelp}>
                        {definition.help[name]}
                      </span>
                    )}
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
              {association && (
                <label className={styles.textField}>
                  {definition.labels.phone}
                  <span id="survey-phone-help" className={styles.fieldHelp}>
                    {definition.help?.phone}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    name="phone"
                    maxLength={60}
                    aria-invalid={!!errors.phone}
                    aria-describedby={
                      errors.phone
                        ? "survey-phone-help survey-phone-error"
                        : "survey-phone-help"
                    }
                    value={answers.phone ?? ""}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                  {errors.phone && (
                    <span id="survey-phone-error" className={styles.error}>
                      {errors.phone}
                    </span>
                  )}
                </label>
              )}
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
