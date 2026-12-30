import { articlesHero } from "@/content/articles-page";
import { ArticlesPublicPage } from "@/features/public-site/articles/articles-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "المقالات - سويد",
  description: articlesHero.lead,
  path: "/articles",
});

export default function ArticlesPage() {
  return <ArticlesPublicPage />;
}
