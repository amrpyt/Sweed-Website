import type { MetadataRoute } from "next";
import { articleHref, articles } from "@content/articles";
import { contentUpdated, seo } from "@content/seo";
import { siteConfig } from "@/content/site";
import {
  publishedArticles,
  publishedServices,
} from "@/features/content/published";

/** كل صفحة ليها عنوان ووصف في content/seo.ts، ومعاها الخدمات والمقالات المضافة من اللوحة. المقال بتاريخ نشره. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const added = (await publishedServices()).filter(({ shown }) => shown);
  const newArticles = (await publishedArticles()).filter(({ shown }) => shown);
  const published = new Map(
    [...articles, ...newArticles].map((article) => [
      articleHref(article),
      article.date,
    ]),
  );
  const routes = [
    ...Object.keys(seo),
    ...[...added, ...newArticles].map(({ route }) => route),
  ];
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).href,
    lastModified: published.get(route) ?? contentUpdated,
  }));
}
