import type { Metadata } from "next";
import { articles, topics } from "@content/articles";
import { findNewArticle } from "@content/new-articles";
import { loadContent } from "@/features/content/load";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/article.css";

export const metadata: Metadata = siteMetadata;

export default async function ArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await loadContent();
  /* اللينك الغلط مالوش مقال، وصفحة مش موجود بتظهر جوه نفس الإطار. */
  const article =
    articles.find((item) => item.slug === slug) ?? findNewArticle(slug);
  return (
    <SiteDocument
      page="article"
      active="articles"
      name={article && topics[article.topics[0]]}
    >
      {children}
    </SiteDocument>
  );
}
