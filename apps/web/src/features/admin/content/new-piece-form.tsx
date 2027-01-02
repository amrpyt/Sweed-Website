"use client";

import { useActionState } from "react";
import { createArticle, createService } from "./actions";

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
};

/** أول خطوة في خدمة أو مقال جديد: الاسم واللينك. */
export function NewPieceForm({ kind }: { kind: keyof typeof forms }) {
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
