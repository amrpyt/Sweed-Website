"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { getServiceOptions } from "@/content/catalog";
import { getWhatsappUrl } from "@/content/company";
import { captureLeadOrigin } from "./lead-context";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { LeadSuccess } from "./lead-success";
import {
  CONSENT_TEXT,
  leadFormDefaults,
  leadFormMessages,
  leadFormSchema,
} from "./lead-schema";
import styles from "./lead-form.module.css";

/**
 * الفورم الوحيد في الموقع. أي صفحة محتاجة فورم بتركب المكون ده وبتبعتله
 * السياق بتاعها. مفيش صفحة تعمل فورم لوحدها.
 */

export type LeadFormExtraField = {
  readonly key: string;
  readonly label: string;
  readonly hint?: string;
  readonly options?: readonly string[];
};

export type LeadFormProps = {
  /** الصفحة اللي الفورم جواها، بتتبعت مع الطلب. */
  readonly page: string;
  /** مكان الفورم في الصفحة، مثلا home-final أو pkg-PK2. */
  readonly source: string;
  readonly serviceId?: string;
  readonly packageId?: string;
  readonly campaign?: string;
  readonly title?: string;
  /**
   * صفحة زي التواصل عنوانها هو نفسه طلب الفورم، فالعنوان بيتكرر مرتين
   * جنب بعض. بيتخفى بالعين ويفضل للقارئ الصوتي.
   */
  readonly hideTitle?: boolean;
  readonly lead?: string;
  readonly submitLabel?: string;
  readonly note?: string;
  readonly extraFields?: readonly LeadFormExtraField[];
  /** خانة جاهزة بتتحط بعد الخانات الزيادة، زي اختيار ميعاد N4. */
  readonly extraAfterFields?: ReactNode;
  /** بيانات سياق زيادة بتتبعت مع الطلب، زي اختيار الزائر في الصفحة الرئيسية. */
  readonly presetExtras?: Readonly<Record<string, string>>;
};

type FieldErrors = Record<string, string>;
type FormState = "idle" | "sending" | "failed";

const fieldOrder = ["name", "phone", "activity", "city", "service", "note"] as const;

export function LeadForm({
  page,
  source,
  serviceId,
  packageId,
  campaign,
  title = leadFormDefaults.title,
  hideTitle = false,
  lead = leadFormDefaults.lead,
  submitLabel = leadFormDefaults.submitLabel,
  note,
  extraFields = [],
  extraAfterFields,
  presetExtras,
}: LeadFormProps) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [success, setSuccess] = useState<{ requestId: string; answersToken?: string; name: string } | null>(null);
  const [values, setValues] = useState({
    name: "",
    phone: "",
    activity: "",
    city: "",
    service: packageId ?? serviceId ?? "",
    note: "",
    consent: false,
    website: "",
  });
  const [extras, setExtras] = useState<Record<string, string>>({});

  useEffect(() => {
    captureLeadOrigin();
  }, []);

  const serviceOptions = getServiceOptions();
  const selectedLabel = serviceOptions.find((option) => option.value === values.service)?.label;

  function setField(field: keyof typeof values, value: string | boolean) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function focusFirstError(nextErrors: FieldErrors) {
    const firstField = fieldOrder.find((field) => nextErrors[field]);
    if (!firstField) return;

    const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`);
    element?.focus();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const origin = captureLeadOrigin();
    const allExtras = { ...presetExtras, ...extras };
    const payload = {
      ...values,
      service: values.service || undefined,
      note: values.note || undefined,
      page: origin.page ?? page,
      source,
      referrer: origin.referrer,
      qr: origin.qr,
      utm: campaign ? { ...origin.utm, campaign: origin.utm?.campaign ?? campaign } : origin.utm,
      extras: Object.keys(allExtras).length ? allExtras : undefined,
    };

    const parsed = leadFormSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setState("idle");
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setState("sending");

    try {
      const response = await fetch("/api/contact-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; requestId?: string; answersToken?: string; errors?: FieldErrors }
        | null;

      if (response.ok && body?.ok && body.requestId) {
        setSuccess({ requestId: body.requestId, answersToken: body.answersToken, name: values.name });
        /* القسم 11: generate_lead بعد نجاح الحفظ بس، ومن غير أي
           بيانات للزائر — الصفحة والمصدر بس. */
        track("generate_lead", { page, source });
        return;
      }

      if (response.status === 422 && body?.errors) {
        setErrors(body.errors);
        setState("idle");
        focusFirstError(body.errors);
        return;
      }

      setState("failed");
    } catch {
      setState("failed");
    }
  }

  if (success) {
    return (
      <LeadSuccess
        answersToken={success.answersToken}
        name={success.name}
        requestId={success.requestId}
        serviceLabel={selectedLabel}
      />
    );
  }

  const whatsappFallback = getWhatsappUrl(
    [
      "أهلا سويد، الفورم ما بعتش طلبي.",
      values.name ? `الاسم: ${values.name}` : "",
      values.phone ? `الموبايل: ${values.phone}` : "",
      values.activity ? `النشاط: ${values.activity}` : "",
      values.city ? `المدينة: ${values.city}` : "",
      selectedLabel ? `الخدمة: ${selectedLabel}` : "",
      values.note ? `الكلام: ${values.note}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.intro}>
        <h2 className={hideTitle ? "sweed-visually-hidden" : styles.title}>{title}</h2>
        <p className={styles.lead}>{lead}</p>
        {note ? <p className={styles.sessionNote}>{note}</p> : null}
      </div>

      <form className={styles.form} data-testid="lead-form" noValidate onSubmit={handleSubmit} ref={formRef}>
        <label className={styles.field} htmlFor={`${formId}-name`}>
          <span className={styles.label}>اسمك</span>
          <input
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            aria-invalid={errors.name ? true : undefined}
            autoComplete="name"
            className={errors.name ? styles.inputInvalid : styles.input}
            id={`${formId}-name`}
            maxLength={80}
            name="name"
            onChange={(event) => setField("name", event.target.value)}
            type="text"
            value={values.name}
          />
          {errors.name ? (
            <span className={styles.error} id={`${formId}-name-error`}>
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className={styles.field} htmlFor={`${formId}-phone`}>
          <span className={styles.label}>رقم الموبايل</span>
          <input
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            aria-invalid={errors.phone ? true : undefined}
            autoComplete="tel"
            className={errors.phone ? styles.inputInvalid : styles.input}
            dir="ltr"
            id={`${formId}-phone`}
            inputMode="tel"
            maxLength={24}
            name="phone"
            onChange={(event) => setField("phone", event.target.value)}
            type="tel"
            value={values.phone}
          />
          {errors.phone ? (
            <span className={styles.error} id={`${formId}-phone-error`}>
              {errors.phone}
            </span>
          ) : null}
        </label>

        <label className={styles.field} htmlFor={`${formId}-activity`}>
          <span className={styles.label}>نشاطك إيه</span>
          <input
            aria-describedby={errors.activity ? `${formId}-activity-error` : undefined}
            aria-invalid={errors.activity ? true : undefined}
            className={errors.activity ? styles.inputInvalid : styles.input}
            id={`${formId}-activity`}
            maxLength={120}
            name="activity"
            onChange={(event) => setField("activity", event.target.value)}
            type="text"
            value={values.activity}
          />
          {errors.activity ? (
            <span className={styles.error} id={`${formId}-activity-error`}>
              {errors.activity}
            </span>
          ) : null}
        </label>

        <label className={styles.field} htmlFor={`${formId}-city`}>
          <span className={styles.label}>المدينة</span>
          <input
            aria-describedby={errors.city ? `${formId}-city-error` : undefined}
            aria-invalid={errors.city ? true : undefined}
            autoComplete="address-level2"
            className={errors.city ? styles.inputInvalid : styles.input}
            id={`${formId}-city`}
            maxLength={60}
            name="city"
            onChange={(event) => setField("city", event.target.value)}
            type="text"
            value={values.city}
          />
          {errors.city ? (
            <span className={styles.error} id={`${formId}-city-error`}>
              {errors.city}
            </span>
          ) : null}
        </label>

        <label className={styles.field} htmlFor={`${formId}-service`}>
          <span className={styles.label}>الخدمة</span>
          <select
            className={styles.input}
            id={`${formId}-service`}
            name="service"
            onChange={(event) => setField("service", event.target.value)}
            value={values.service}
          >
            <option value="">{leadFormDefaults.servicePlaceholder}</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {extraFields.map((field) => (
          <label className={styles.field} htmlFor={`${formId}-${field.key}`} key={field.key}>
            <span className={styles.label}>{field.label}</span>
            {field.options ? (
              <select
                className={styles.input}
                id={`${formId}-${field.key}`}
                name={field.key}
                onChange={(event) => setExtras((current) => ({ ...current, [field.key]: event.target.value }))}
                value={extras[field.key] ?? ""}
              >
                <option value="">مش محدد</option>
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                className={styles.input}
                id={`${formId}-${field.key}`}
                maxLength={200}
                name={field.key}
                onChange={(event) => setExtras((current) => ({ ...current, [field.key]: event.target.value }))}
                type="text"
                value={extras[field.key] ?? ""}
              />
            )}
            {field.hint ? <span className={styles.hint}>{field.hint}</span> : null}
          </label>
        ))}

        {extraAfterFields}

        <label className={styles.field} htmlFor={`${formId}-note`}>
          <span className={styles.label}>إيه اللي تاعبك أو محتاجه؟</span>
          <textarea
            aria-describedby={errors.note ? `${formId}-note-error` : undefined}
            aria-invalid={errors.note ? true : undefined}
            className={errors.note ? styles.textareaInvalid : styles.textarea}
            id={`${formId}-note`}
            maxLength={600}
            name="note"
            onChange={(event) => setField("note", event.target.value)}
            rows={4}
            value={values.note}
          />
          {errors.note ? (
            <span className={styles.error} id={`${formId}-note-error`}>
              {errors.note}
            </span>
          ) : null}
        </label>

        <label className={styles.consent}>
          <input
            checked={values.consent}
            name="consent"
            onChange={(event) => setField("consent", event.target.checked)}
            type="checkbox"
          />
          <span>{CONSENT_TEXT}</span>
        </label>

        <div aria-hidden="true" className={styles.honeypot}>
          <label htmlFor={`${formId}-website`}>الموقع</label>
          <input
            autoComplete="off"
            id={`${formId}-website`}
            name="website"
            onChange={(event) => setField("website", event.target.value)}
            tabIndex={-1}
            type="text"
            value={values.website}
          />
        </div>

        <button className={styles.submit} disabled={state === "sending"} type="submit">
          {state === "sending" ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              {leadFormMessages.sending}
            </>
          ) : (
            submitLabel
          )}
        </button>

        <p className={styles.privacy}>
          <Link href="/privacy">بياناتك أمانة</Link>، بنستخدمها عشان نرد على طلبك بس.
        </p>

        {state === "failed" ? (
          <div className={styles.failure} role="alert">
            <p>{leadFormMessages.failure}</p>
            <a href={whatsappFallback} target="_blank" rel="noreferrer">
              كلمنا واتساب
            </a>
          </div>
        ) : null}
      </form>
    </div>
  );
}
