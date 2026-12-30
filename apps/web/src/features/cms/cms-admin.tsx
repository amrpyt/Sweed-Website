"use client";

import { useState } from "react";
import {
  cmsArticleSchema,
  cmsKindLabels,
  cmsKinds,
  cmsProjectSchema,
  cmsReviewSchema,
  cmsTeamSchema,
  kindsNeedingPermission,
  type CmsKind,
} from "./contracts";
import styles from "./cms-admin.module.css";

/**
 * T14-5 N10: لوحة إدارة المحتوى.
 *
 * شاشة واحدة بتضيف وتعدل مقال ومشروع ورأي وعضو فريق، ومعاينة قبل
 * النشر. الإذن خانة إجباري للمشروع والرأي: المخطط بيرفض النشر من
 * غيرها هنا، وconvex/cms.ts بيرفضه تاني على السيرفر.
 *
 * الدخول بحساب لكل شخص: الصفحة ما بتفتحش من غير حساب، وكل ميوتيشن
 * بتتأكد من الهوية على السيرفر كمان، فمفيش كلمة سر مشتركة.
 */

type Field = {
  readonly key: string;
  readonly label: string;
  readonly kind?: "text" | "area" | "number" | "check" | "date";
  readonly hint?: string;
};

const fieldsByKind: Readonly<Record<CmsKind, readonly Field[]>> = {
  article: [
    { key: "slug", label: "الرابط" },
    { key: "title", label: "العنوان" },
    { key: "summary", label: "السطر التعريفي", kind: "area" },
    { key: "category", label: "القسم" },
    { key: "readingTime", label: "مدة القراية" },
    { key: "bodyJson", label: "النص", kind: "area" },
    { key: "imageAlt", label: "وصف الصورة بالعربي" },
  ],
  project: [
    { key: "slug", label: "الرابط" },
    { key: "name", label: "اسم المشروع" },
    { key: "sector", label: "المجال" },
    { key: "story", label: "الحكاية", kind: "area" },
    { key: "problem", label: "المشكلة", kind: "area" },
    { key: "result", label: "النتيجة", kind: "area" },
    { key: "imageAlt", label: "وصف الصورة بالعربي" },
    { key: "permissionGranted", label: "العميل وافق على عرض شغله", kind: "check" },
    { key: "permissionNote", label: "الإذن اتسجل إزاي", hint: "رسالة واتساب، أو إيميل، أو ورق" },
  ],
  review: [
    { key: "text", label: "نص الرأي", kind: "area" },
    { key: "name", label: "اسم صاحب الرأي" },
    { key: "activity", label: "نشاطه" },
    { key: "permissionGranted", label: "صاحب الرأي وافق على النشر", kind: "check" },
    { key: "approvedOn", label: "تاريخ الموافقة", kind: "date" },
  ],
  team: [
    { key: "name", label: "الاسم" },
    { key: "role", label: "الدور" },
    { key: "initials", label: "الحرفين" },
    { key: "order", label: "الترتيب", kind: "number" },
  ],
};

const schemaByKind = {
  article: cmsArticleSchema,
  project: cmsProjectSchema,
  review: cmsReviewSchema,
  team: cmsTeamSchema,
} as const;

type Values = Record<string, string | number | boolean>;

function emptyValues(kind: CmsKind): Values {
  const values: Values = { published: false };
  for (const field of fieldsByKind[kind]) {
    values[field.key] = field.kind === "check" ? false : field.kind === "number" ? 0 : "";
  }
  return values;
}

export function CmsAdmin({ connected, editor }: { connected: boolean; editor: string | null }) {
  const [kind, setKind] = useState<CmsKind>("article");
  const [values, setValues] = useState<Values>(() => emptyValues("article"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);

  if (!editor) {
    return (
      <main className={styles.page} id="main">
        <h1>إدارة المحتوى</h1>
        <p className={styles.blocked}>
          الصفحة دي ما بتفتحش من غير حساب. كل واحد بيدخل بحسابه هو، مفيش كلمة سر مشتركة.
        </p>
      </main>
    );
  }

  const fields = fieldsByKind[kind];
  const needsPermission = kindsNeedingPermission.includes(kind);
  const permissionMissing = needsPermission && values.permissionGranted !== true;

  const switchKind = (next: CmsKind) => {
    setKind(next);
    setValues(emptyValues(next));
    setErrors({});
    setPreview(false);
    setSaved(null);
  };

  const check = (publish: boolean) => {
    const parsed = schemaByKind[kind].safeParse({ ...values, published: publish });
    if (parsed.success) {
      setErrors({});
      return parsed.data;
    }

    const next: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !next[key]) next[key] = issue.message;
    }
    setErrors(next);
    return null;
  };

  return (
    <main className={styles.page} id="main">
      <h1>إدارة المحتوى</h1>
      <p className={styles.editor}>
        داخل باسم: <bdi dir="ltr">{editor}</bdi>
      </p>
      {connected ? null : (
        <p className={styles.blocked}>
          القاعدة مش متوصلة دلوقتي، فالحفظ مقفول. CONVEX_URL لازم يتحط في متغيرات البيئة.
        </p>
      )}

      <div aria-label="نوع المحتوى" className={styles.tabs} role="tablist">
        {cmsKinds.map((item) => (
          <button
            aria-selected={item === kind}
            className={styles.tab}
            key={item}
            onClick={() => switchKind(item)}
            role="tab"
            type="button"
          >
            {cmsKindLabels[item]}
          </button>
        ))}
      </div>

      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = check(true);
          if (parsed) setSaved(`${cmsKindLabels[kind]} جاهز للنشر`);
        }}
      >
        {fields.map((field) => (
          <label className={styles.field} key={field.key}>
            <span>{field.label}</span>
            {field.kind === "check" ? (
              <input
                checked={values[field.key] === true}
                name={field.key}
                onChange={(event) =>
                  setValues((current) => ({ ...current, [field.key]: event.target.checked }))
                }
                type="checkbox"
              />
            ) : field.kind === "area" ? (
              <textarea
                name={field.key}
                onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                rows={4}
                value={String(values[field.key] ?? "")}
              />
            ) : (
              <input
                name={field.key}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [field.key]:
                      field.kind === "number" ? Number(event.target.value) : event.target.value,
                  }))
                }
                type={field.kind === "number" ? "number" : field.kind === "date" ? "date" : "text"}
                value={String(values[field.key] ?? "")}
              />
            )}
            {field.hint ? <small>{field.hint}</small> : null}
            {errors[field.key] ? <strong className={styles.error}>{errors[field.key]}</strong> : null}
          </label>
        ))}

        {permissionMissing ? (
          <p className={styles.blocked}>
            {kind === "project"
              ? "مينفعش ينشر قبل ما تسجل إن العميل وافق."
              : "مينفعش ينشر قبل ما تسجل إن صاحب الرأي وافق."}
          </p>
        ) : null}

        <div className={styles.actions}>
          <button
            onClick={() => {
              if (check(false)) setPreview(true);
            }}
            type="button"
          >
            عاين الأول
          </button>
          <button disabled={!connected || permissionMissing} type="submit">
            انشر
          </button>
        </div>
      </form>

      {preview ? (
        <section aria-label="معاينة قبل النشر" className={styles.preview}>
          <h2>المعاينة</h2>
          <dl>
            {fields.map((field) => (
              <div key={field.key}>
                <dt>{field.label}</dt>
                <dd>{typeof values[field.key] === "boolean" ? (values[field.key] ? "آه" : "لأ") : String(values[field.key] ?? "")}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {saved ? <p className={styles.saved}>{saved}</p> : null}
    </main>
  );
}
