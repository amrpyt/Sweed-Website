import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const workspaceRoot = fileURLToPath(new URL("../..", import.meta.url));

const isDevelopment = process.env.NODE_ENV !== "production";

// The site stays closed to search engines until SITE_LAUNCHED is explicitly "true".
// Keep this in sync with src/lib/site-launch.ts.
const isSiteLaunched = process.env.SITE_LAUNCHED?.trim().toLowerCase() === "true";

const scriptSrc = ["'self'", "'unsafe-inline'", "blob:", "https:"];
if (isDevelopment) {
  scriptSrc.push("'unsafe-eval'");
}

const connectSrc = ["'self'", "https:", "blob:"];
if (isDevelopment) {
  connectSrc.push("ws:", "wss:", "http://localhost:3000");
}

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      // القسم 9: مفيش صورة ولا خط ولا استايل بيتحمل من برة الموقع دلوقتي،
      // فالسماح العام اتشال وبقى كل نوع على قد اللي بيستعمله بجد.
      "default-src 'self' data: blob:",
      `script-src ${scriptSrc.join(" ")}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      `connect-src ${connectSrc.join(" ")}`,
      "worker-src 'self' blob:",
      // الفيديو الوحيد في الموقع هو فيديوهات مقال الإعلانات، وكلها nocookie.
      "frame-src https://www.youtube-nocookie.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

if (!isDevelopment) {
  securityHeaders.push({
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  });
}

if (!isSiteLaunched) {
  securityHeaders.push({
    key: "X-Robots-Tag",
    value: "noindex, nofollow",
  });
}

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: workspaceRoot,
  },
  images: {
    // T14-5 B14: الصور تتبعت avif أو webp، والمقاسات دي بتغطي من 390 لحد 1440.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [64, 96, 128, 200, 256, 360, 480],
    qualities: [75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  experimental: {
    /* كل مجموعة صفحات ليها قالب html لوحدها، فصفحة الرابط الغلط ليها ملف مستقل. */
    globalNotFound: true,
  },
  async redirects() {
    return [
      /* T14-6: مؤقت لحد ما صفحتين الخدمة دول يتبنوا في المرحلة 2. */
      {
        source: "/services/identity",
        destination: "/services/branding",
        permanent: false,
      },
      {
        source: "/services/diagnosis",
        destination: "/diagnosis",
        permanent: false,
      },
      {
        source: "/services/development",
        destination: "/services/software-development",
        permanent: true,
      },
      // T14-5 B10: 17 لينك مشروع كانوا بيدوا 404. بيتحولوا 301 على /portfolio،
      // وصفحات المشاريع الجديدة على /portfolio/[slug].
      ...[
        "boubyan",
        "damer",
        "damer-boubyan",
        "damer-boubyan-brand",
        "elmaher-group",
        "elmaher-ooh",
        "elmaher-brand",
        "snap-shop",
        "snap-shop-brand",
        "snap-shop-marketing",
        "sweed-brand",
        "sweed-method",
        "crm-system",
        "ecommerce",
        "lead-automation",
        "ops-platform",
        "sweed-website",
      ].map((slug) => ({
        source: `/work/${slug}`,
        destination: "/portfolio",
        statusCode: 301 as const,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
