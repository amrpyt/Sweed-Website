import type { AnalyticsIds } from "../features/analytics/settings";

/**
 * سياسة المحتوى. مفيش سكريبت أو اتصال بيتسمح لبرة الموقع غير المكتوب هنا بالاسم.
 */
const base = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
];

const development = () => process.env.NODE_ENV !== "production";

/* الفيديو الوحيد في الموقع فيديوهات مقال الإعلانات. */
const frames = "frame-src https://www.youtube-nocookie.com";
const TURNSTILE = "https://challenges.cloudflare.com";

/**
 * صفحات الزوار ثابتة ومتخزنة عشان السرعة، وNext بيكتب فيها سكريبت بيانات جوه الصفحة،
 * فـ unsafe-inline لازم تفضل هنا. السماح العام بأي https اتشال.
 */
export function publicPolicy(analytics: AnalyticsIds | null, humanCheck = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim())) {
  const scripts = ["'self'", "'unsafe-inline'"];
  const connections = ["'self'"];
  const images: string[] = [];
  if (analytics?.google) {
    scripts.push("https://www.googletagmanager.com");
    connections.push("https://*.google-analytics.com", "https://*.analytics.google.com");
    images.push("https://*.google-analytics.com");
  }
  if (analytics?.meta) {
    scripts.push("https://connect.facebook.net");
    connections.push("https://www.facebook.com", "https://connect.facebook.net");
    images.push("https://www.facebook.com");
  }
  if (analytics?.clarity) {
    scripts.push("https://*.clarity.ms");
    connections.push("https://*.clarity.ms", "https://c.bing.com");
    images.push("https://*.clarity.ms", "https://c.bing.com");
  }
  if (humanCheck) scripts.push(TURNSTILE);
  if (development()) {
    scripts.push("'unsafe-eval'");
    connections.push("ws:");
  }
  const rules = base.map((rule) => (rule.startsWith("img-src") ? [rule, ...images].join(" ") : rule));
  return [...rules, humanCheck ? `${frames} ${TURNSTILE}` : frames, `script-src ${scripts.join(" ")}`, `connect-src ${connections.join(" ")}`].join("; ");
}

/** لوحة الإدارة: كل سكريبت لازم معاه رقم الطلب، ومفيش سكريبت مكتوب جوه الصفحة بيشتغل. */
export function adminPolicy(nonce: string) {
  const scripts = [`'nonce-${nonce}'`, "'strict-dynamic'"];
  if (development()) scripts.push("'unsafe-eval'");
  return [
    ...base,
    "frame-src 'none'",
    `script-src ${scripts.join(" ")}`,
    `connect-src 'self'${development() ? " ws:" : ""}`,
  ].join("; ");
}
