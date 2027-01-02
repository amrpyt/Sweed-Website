import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { articleHref, articles, articleSeo } from "@content/articles";
import { findNewArticle } from "@content/new-articles";
import { loadContent, loadReads } from "@/features/content/load";
import { publishedArticles } from "@/features/content/published";
import { JsonLd } from "@/features/site/json-ld";
import { ArticlePage } from "@/features/site/pages/article";
import { describe } from "@/features/site/seo";
import { articleData } from "@/features/site/structured-data";

type Props = { params: Promise<{ slug: string }> };

/* المقال المنشور بيتبني مع الموقع، واللي يتنشر بعد كده بيتبني مع أول زيارة. */
export const generateStaticParams = async () =>
  [
    ...articles,
    ...(await publishedArticles()).filter(({ shown }) => shown),
  ].map(({ slug }) => ({ slug }));

/** المخفي والناقص بيشوفه المحرر في المعاينة بس. */
async function find({ params }: Props) {
  await loadContent();
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (article) return article;
  const added = findNewArticle(slug);
  return added && (added.shown || (await draftMode()).isEnabled)
    ? added
    : notFound();
}

export async function generateMetadata(props: Props) {
  const article = await find(props);
  return describe({ ...articleSeo(article), route: articleHref(article) });
}

export default async function Page(props: Props) {
  const article = await find(props);
  await loadReads();
  return (
    <>
      <ArticlePage article={article} />
      <JsonLd items={articleData(article)} />
    </>
  );
}
