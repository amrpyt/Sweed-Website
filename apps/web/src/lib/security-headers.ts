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

/**
 * صفحات الزوار ثابتة ومتخزنة عشان السرعة، وNext بيكتب فيها سكريبت بيانات جوه الصفحة،
 * فـ unsafe-inline لازم تفضل هنا. السماح العام بأي https اتشال.
 */
export function publicPolicy(analytics: boolean) {
  const scripts = ["'self'", "'unsafe-inline'"];
  const connections = ["'self'"];
  if (analytics) {
    scripts.push("https://www.googletagmanager.com");
    connections.push("https://*.google-analytics.com", "https://*.analytics.google.com");
  }
  if (development()) {
    scripts.push("'unsafe-eval'");
    connections.push("ws:");
  }
  return [...base, frames, `script-src ${scripts.join(" ")}`, `connect-src ${connections.join(" ")}`].join("; ");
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
