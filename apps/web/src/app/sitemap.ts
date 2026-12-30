import type { MetadataRoute } from "next";
import { getServiceDetailHref } from "@/features/public-site/shared/service-route";
import { contentRepository } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/**
 * T14-5 القسم 11: خريطة الموقع. /offers و /products فاضلين، واتضاف
 * /diagnosis و /enterprise و /faq. وصفحات /go/* ما بتدخلش الخريطة أبدا.
 */
const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/offers",
  "/products",
  "/portfolio",
  "/articles",
  "/diagnosis",
  "/enterprise",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
];

/**
 * تاريخ آخر تعديل حقيقي. BUILD_DATE بيتحط وقت البناء في فيرسل،
 * ولو مش موجود بنستعمل وقت تشغيل البناء نفسه، مش تاريخ مكتوب بالإيد.
 */
function lastModified() {
  const fromEnv = process.env.BUILD_DATE?.trim();
  if (fromEnv) {
    const parsed = new Date(fromEnv);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }

  return new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = [...new Set(contentRepository.getServices().map((service) => getServiceDetailHref(service.slug)))];
  const articleRoutes = contentRepository.getArticles().map((article) => `/articles/${article.slug}`);
  const modified = lastModified();

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: modified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
