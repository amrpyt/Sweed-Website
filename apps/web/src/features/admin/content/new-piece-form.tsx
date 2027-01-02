"use client";

import { useActionState } from "react";
import { createArticle, createOffer, createService } from "./actions";

const forms = {
  service: {
    send: createService,
    name: "اسم الخدمة",
    most: 40,
    example: "برنامج إدارة العملاء",
    link: "crm-system",
    longest: 40,
    start: "ابدأ الخدمة",
  },
  article: {
    send: createArticle,
    name: "عنوان المقال",
    most: 60,
    example: "إزاي تختار اسم مشروعك",
    link: "choose-brand-name",
    longest: 60,
    start: "ابدأ المقال",
  },
  offer: {
    send: createOffer,
    name: "اسم العرض",
    most: 40,
    example: "إدارة السوشيال ميديا",
    link: "social-media",
    longest: 40,
    start: "ابدأ الصفحة",
  },
};

/** أول خطوة في خدمة أو مقال أو صفحة هبوط: الاسم واللينك، وتبدأ من إيه لو فيه. */
export function NewPieceForm({
  kind,
  from,
}: {
  kind: keyof typeof forms;
  from?: { slug: string; name: string }[];
}) {
  const form = forms[kind];
  const [result, send, busy] = useActionState(form.send, {});
  return (
    <form className="ad-form" action={send}>
      <label>
        {form.name}
        <input
          name="name"
          required
          maxLength={form.most}
          placeholder={form.example}
        />
      </label>
      <label>
        لينك الصفحة بالإنجليزي
        <input
          name="slug"
          required
          maxLength={form.longest}
          dir="ltr"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={form.link}
          aria-describedby="slug-note"
        />
        <small id="slug-note">
          حروف صغيرة وأرقام وشرطة بين الكلام. اللينك ما بيتغيرش بعد كده.
        </small>
      </label>
      {from ? (
        <label>
          ابدأ بكلام عرض موجود
          <select name="from" defaultValue={from[0]?.slug}>
            {from.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
            <option value="">صفحة فاضية</option>
          </select>
          <small>
            هتلاقي كل الخانات مكتوبة وتغير البيانات بس. السعر والميعاد والآراء
            مش بيتنسخوا.
          </small>
        </label>
      ) : null}
      {result.error ? (
        <p className="ad-error" role="alert">
          {result.error}
        </p>
      ) : null}
      <div className="ad-buttons">
        <button className="ad-button" disabled={busy}>
          {form.start}
        </button>
      </div>
    </form>
  );
}
