import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import { analyticsIds } from "./src/features/analytics/settings";
import { areDraftPagesOpen, draftRoutes } from "./src/lib/draft-pages";
import { publicPolicy } from "./src/lib/security-headers";

const workspaceRoot = fileURLToPath(new URL("../..", import.meta.url));

const isDevelopment = process.env.NODE_ENV !== "production";

// The site stays closed to search engines until SITE_LAUNCHED is explicitly "true".
// Keep this in sync with src/lib/site-launch.ts.
const isSiteLaunched =
  process.env.SITE_LAUNCHED?.trim().toLowerCase() === "true";

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: publicPolicy(analyticsIds()),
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
  /* الصفحة المقفولة بتروح لرابط مش موجود، فبتظهر صفحة الرابط الغلط بحالة 404. */
  async rewrites() {
    return {
      beforeFiles: areDraftPagesOpen()
        ? []
        : draftRoutes.map((source) => ({ source, destination: "/_closed" })),
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      {
        source: "/diagnosis",
        destination: "/services/diagnosis",
        permanent: true,
      },
      {
        source: "/services/development",
        destination: "/services/software-development",
        permanent: true,
      },
      { source: "/work", destination: "/portfolio", permanent: true },
      { source: "/work/:path*", destination: "/portfolio", permanent: true },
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
