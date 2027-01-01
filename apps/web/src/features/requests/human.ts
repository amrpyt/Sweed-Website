/**
 * تحقق Turnstile من Cloudflare ضد السبام. مقفول لحد ما المفتاحين يتحطوا، ومن غيرهم الملف ده ما
 * بيحملش أي سكريبت من برة. وهو شغال بيبان للزائر بس لو Cloudflare شكت فيه.
 */
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (element: HTMLElement, options: object) => string;
  remove: (id: string) => void;
};
const turnstile = () => (window as { turnstile?: Turnstile }).turnstile;

let loading: Promise<void> | undefined;
const load = () =>
  (loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = undefined;
      reject(new Error("turnstile"));
    };
    document.head.append(script);
  }));

export async function humanToken(): Promise<string | undefined> {
  if (!SITE_KEY) return undefined;
  const box = document.createElement("div");
  Object.assign(box.style, { position: "fixed", insetInline: "0", bottom: "16px", display: "grid", placeItems: "center", zIndex: "2000" });
  let id: string | undefined;
  try {
    await load();
    document.body.append(box);
    return await new Promise<string | undefined>((resolve) => {
      id = turnstile()?.render(box, {
        sitekey: SITE_KEY,
        language: "ar",
        appearance: "interaction-only",
        callback: resolve,
        "error-callback": () => resolve(undefined),
        "timeout-callback": () => resolve(undefined),
      });
      if (!id) resolve(undefined);
    });
  } catch {
    return undefined;
  } finally {
    if (id) turnstile()?.remove(id);
    box.remove();
  }
}
