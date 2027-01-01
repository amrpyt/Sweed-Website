"use client";

import { useActionState } from "react";
import { createService } from "./actions";

export function NewServiceForm() {
  const [result, send, busy] = useActionState(createService, {});
  return (
    <form className="ad-form" action={send}>
      <label>
        اسم الخدمة
        <input
          name="name"
          required
          maxLength={40}
          placeholder="برنامج إدارة العملاء"
        />
      </label>
      <label>
        لينك الصفحة بالإنجليزي
        <input
          name="slug"
          required
          maxLength={40}
          dir="ltr"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="crm-system"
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
          ابدأ الخدمة
        </button>
      </div>
    </form>
  );
}
