"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { renderSVG } from "uqr";
import { acceptInvite } from "./actions";

type Answer = { ok: boolean; busy?: boolean; body: Record<string, unknown> | null };

async function auth(path: string, body: object = {}): Promise<Answer> {
  try {
    const response = await fetch(`/api/auth${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return { ok: response.ok, busy: response.status === 429, body: (await response.json().catch(() => null)) as Answer["body"] };
  } catch {
    return { ok: false, body: null };
  }
}

const TOO_FAST = "محاولات كتير ورا بعض. استنى دقيقة وجرب تاني.";

const read = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  return (name: string) => String(form.get(name) ?? "").trim();
};

function useStep() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async (work: () => Promise<string | void>) => {
    setBusy(true);
    setError("");
    setError((await work()) ?? "");
    setBusy(false);
  };
  return { error, busy, run };
}

function Form(props: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  button: string;
  busy: boolean;
  error: string;
  children: ReactNode;
}) {
  return (
    <form className="ad-form" onSubmit={props.onSubmit}>
      {props.children}
      {props.error ? (
        <p className="ad-error" role="alert">
          {props.error}
        </p>
      ) : null}
      <button className="ad-button" disabled={props.busy}>
        {props.button}
      </button>
    </form>
  );
}

const Code = ({ label = "الكود من تطبيق الأكواد" }) => (
  <label>
    {label}
    <input name="code" required autoFocus autoComplete="one-time-code" inputMode="numeric" dir="ltr" maxLength={20} />
  </label>
);

export function LoginForm() {
  const [step, setStep] = useState<"password" | "code" | "backup">("password");
  const { error, busy, run } = useStep();

  const password = (event: FormEvent<HTMLFormElement>) => {
    const value = read(event);
    void run(async () => {
      const { ok, busy, body } = await auth("/sign-in/email", { email: value("email"), password: value("password") });
      if (body?.code === "LOCKED") return "محاولات كتير غلط. الحساب مقفول 15 دقيقة.";
      if (busy) return TOO_FAST;
      if (!ok) return "البريد أو كلمة السر مش مظبوطين.";
      if (body?.twoFactorRedirect) setStep("code");
      else window.location.assign("/admin/setup");
    });
  };

  const code = (event: FormEvent<HTMLFormElement>) => {
    const value = read(event);
    void run(async () => {
      const path = step === "code" ? "/two-factor/verify-totp" : "/two-factor/verify-backup-code";
      const { ok, busy } = await auth(path, { code: value("code").replace(/\s/g, "") });
      if (busy) return TOO_FAST;
      if (!ok) return "الكود مش مظبوط أو خلص وقته.";
      window.location.assign("/admin");
    });
  };

  if (step === "password")
    return (
      <Form key="password" onSubmit={password} button="دخول" busy={busy} error={error}>
        <label>
          البريد
          <input name="email" type="email" required autoComplete="username" dir="ltr" maxLength={200} />
        </label>
        <label>
          كلمة السر
          <input name="password" type="password" required autoComplete="current-password" dir="ltr" maxLength={128} />
        </label>
      </Form>
    );

  const backup = step === "backup";
  return (
    <>
      <Form key={step} onSubmit={code} button="تأكيد" busy={busy} error={error}>
        <Code label={backup ? "كود استرجاع" : undefined} />
      </Form>
      <button className="ad-link" type="button" onClick={() => setStep(backup ? "code" : "backup")}>
        {backup ? "معايا تطبيق الأكواد" : "مش معايا الموبايل، هدخل بكود استرجاع"}
      </button>
    </>
  );
}

export function SetupForm() {
  const [setup, setSetup] = useState<{ uri: string; codes: string[] } | null>(null);
  const { error, busy, run } = useStep();

  const start = (event: FormEvent<HTMLFormElement>) => {
    const value = read(event);
    void run(async () => {
      const { ok, body } = await auth("/two-factor/enable", { password: value("password") });
      if (!ok) return "كلمة السر مش مظبوطة.";
      setSetup({ uri: String(body?.totpURI), codes: body?.backupCodes as string[] });
    });
  };

  const verify = (event: FormEvent<HTMLFormElement>) => {
    const value = read(event);
    void run(async () => {
      const { ok } = await auth("/two-factor/verify-totp", { code: value("code").replace(/\s/g, "") });
      if (!ok) return "الكود مش مظبوط. استنى الكود الجديد وجرب تاني.";
      window.location.assign("/admin");
    });
  };

  if (!setup)
    return (
      <Form onSubmit={start} button="ابدأ" busy={busy} error={error}>
        <label>
          كلمة السر
          <input name="password" type="password" required autoComplete="current-password" dir="ltr" maxLength={128} />
        </label>
      </Form>
    );

  const secret = new URL(setup.uri).searchParams.get("secret") ?? "";
  return (
    <>
      <ol className="ad-steps">
        <li>
          افتح تطبيق أكواد على موبايلك، زي Google Authenticator، وصور المربع ده.
          {/* eslint-disable-next-line @next/next/no-img-element -- صورة متولدة هنا، مش ملف */}
          <img className="ad-qr" alt="كود التطبيق" src={`data:image/svg+xml,${encodeURIComponent(renderSVG(setup.uri))}`} />
          <span>أو اكتب المفتاح ده في التطبيق:</span>
          <code dir="ltr">{secret}</code>
        </li>
        <li>
          اكتب أكواد الاسترجاع دي في مكان أمين. كل كود بيدخلك مرة واحدة لو الموبايل ضاع.
          <ul className="ad-codes" dir="ltr">
            {setup.codes.map((code) => (
              <li key={code}>{code}</li>
            ))}
          </ul>
        </li>
      </ol>
      <Form onSubmit={verify} button="فعل الحساب" busy={busy} error={error}>
        <Code />
      </Form>
    </>
  );
}

export function InviteForm() {
  const { error, busy, run } = useStep();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    const value = read(event);
    void run(async () => {
      if (value("password") !== value("again")) return "كلمتين السر مش زي بعض.";
      const result = await acceptInvite(window.location.hash.slice(1), value("password"));
      if (result.error) return result.error;
      window.location.assign("/admin/login");
    });
  };
  return (
    <Form onSubmit={submit} button="افتح الحساب" busy={busy} error={error}>
      <label>
        كلمة سر جديدة، 12 حرف على الأقل
        <input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" dir="ltr" />
      </label>
      <label>
        اكتبها تاني
        <input name="again" type="password" required minLength={12} maxLength={128} autoComplete="new-password" dir="ltr" />
      </label>
    </Form>
  );
}

export function SignOut() {
  const leave = (path: string) => void auth(path).then(() => window.location.assign("/admin/login"));
  return (
    <>
      <button type="button" onClick={() => leave("/sign-out")}>
        خروج
      </button>
      <button type="button" onClick={() => leave("/revoke-sessions")}>
        خروج من كل الأجهزة
      </button>
    </>
  );
}
