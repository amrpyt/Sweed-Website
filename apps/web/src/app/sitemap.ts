import type { MetadataRoute } from "next";
import { articleHref, articles } from "@content/articles";
import { contentUpdated, seo } from "@content/seo";
import { siteConfig } from "@/content/site";

/** كل صفحة ليها عنوان ووصف في content/seo.ts. المقال بتاريخ نشره. */
export default function sitemap(): MetadataRoute.Sitemap {
  const published = new Map(
    articles.map((article) => [articleHref(article), article.date]),
  );
  return Object.keys(seo).map((route) => ({
    url: new URL(route, siteConfig.url).href,
    lastModified: published.get(route) ?? contentUpdated,
  }));
}
