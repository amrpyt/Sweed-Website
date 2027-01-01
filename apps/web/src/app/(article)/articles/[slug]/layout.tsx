import type { Metadata } from "next";
import { articles, findArticle, topics } from "@content/articles";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/article.css";

export const metadata: Metadata = siteMetadata;
export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));

export default async function ArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  return (
    <SiteDocument
      page="article"
      active="articles"
      name={topics[article.topics[0]]}
    >
      {children}
    </SiteDocument>
  );
}
