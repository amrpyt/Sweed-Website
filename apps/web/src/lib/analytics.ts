/**
 * T14-5 القسم 11، القياس.
 *
 * كل الأحداث من الملف ده وبس، وما بتشتغلش غير لما يتحقق شرطين مع بعض:
 *   1. متغير القياس موجود (NEXT_PUBLIC_ANALYTICS_ID)
 *   2. الزائر ضغط "موافق" في شريط الموافقة
 *
 * وممنوع منعا باتا الاسم أو الموبايل أو الإيميل أو نص الرسالة يتبعتوا
 * للقياس. الدالة بتنضف اللي بيتبعت قبل ما يخرج، ولو لقت مفتاح ممنوع
 * بتشيله، فحتى لو حد نسي ومرر حاجة منهم مش هتخرج من الجهاز.
 */

export const analyticsEvents = [
  "generate_lead",
  "whatsapp_click",
  "view_package",
  "quote_request",
  "catalog_download",
  "newsletter_signup",
  "qr_visit",
  "cookie_consent",
] as const;

export type AnalyticsEvent = (typeof analyticsEvents)[number];

export const consentStorageKey = "sweed-analytics-consent";

/** المفاتيح اللي ما تخرجش من الجهاز مهما حصل. */
const bannedKeys = [
  "name",
  "fullname",
  "phone",
  "mobile",
  "whatsapp",
  "email",
  "mail",
  "message",
  "notes",
  "note",
  "text",
  "body",
  "city",
  "address",
];

export type AnalyticsPayload = Readonly<Record<string, string | number | boolean>>;

/** بيشيل أي مفتاح فيه بيانات الزائر، وبيقصر النص على 60 حرف. */
export function sanitizePayload(payload: AnalyticsPayload = {}): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};

  for (const [key, value] of Object.entries(payload)) {
    const lower = key.toLowerCase();
    if (bannedKeys.some((banned) => lower.includes(banned))) continue;
    clean[key] = typeof value === "string" ? value.slice(0, 60) : value;
  }

  return clean;
}

export function getAnalyticsId() {
  return process.env.NEXT_PUBLIC_ANALYTICS_ID?.trim() ?? "";
}

export function hasConsent() {
  if (typeof window === "undefined") return false;

  try {
    return window.localStorage.getItem(consentStorageKey) === "granted";
  } catch {
    return false;
  }
}

export function isAnalyticsOn() {
  return Boolean(getAnalyticsId()) && hasConsent();
}

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: AnalyticsEvent, payload: AnalyticsPayload = {}) {
  if (!isAnalyticsOn()) return false;

  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return false;

  gtag("event", event, sanitizePayload(payload));
  return true;
}

export function setConsent(granted: boolean) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(consentStorageKey, granted ? "granted" : "denied");
  } catch {
    /* المتصفح مقفل التخزين، فالقياس بيفضل مقفول وخلاص. */
  }
}
