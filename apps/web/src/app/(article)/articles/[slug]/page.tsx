import { loadContent } from "@/features/content/load";
import { findArticle } from "@content/articles";
import type { SeoRoute } from "@content/seo";
import { ArticlePage } from "@/features/site/pages/article";
import { pageMetadata } from "@/features/site/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata(`/articles/${slug}` as SeoRoute);
}

export default async function Page({ params }: Props) {
  await loadContent();
  const { slug } = await params;
  return <ArticlePage article={findArticle(slug)} />;
}
