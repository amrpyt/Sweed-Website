"use client";

import { useActionState, type ReactNode } from "react";
import type { Result } from "./actions";

/** فورم بيكلم السيرفر، وبيكتب النتيجة تحته. */
export function ActionForm(props: {
  action: (state: Result, form: FormData) => Promise<Result>;
  className?: string;
  children: ReactNode;
}) {
  const [result, submit, busy] = useActionState(props.action, {});
  return (
    <form action={submit} className={props.className ?? "ad-form"} aria-busy={busy}>
      {props.children}
      <div aria-live="polite">
        {result.error ? <p className="ad-error">{result.error}</p> : null}
        {result.ok ? <p className="ad-ok">{result.ok}</p> : null}
        {result.next ? (
          <>
            <p>{result.next[0]}</p>
            <ul>
              {result.next.slice(1).map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </>
        ) : null}
        {result.link ? (
          <input className="ad-copy" readOnly dir="ltr" aria-label="لينك الدعوة" value={result.link} />
        ) : null}
      </div>
    </form>
  );
}

export const ConfirmCode = () => (
  <label>
    كود من تطبيق الأكواد
    <input name="code" autoComplete="one-time-code" inputMode="numeric" dir="ltr" maxLength={10} />
  </label>
);
