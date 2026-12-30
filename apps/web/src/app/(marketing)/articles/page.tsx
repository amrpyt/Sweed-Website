import { pageSeo } from "@/content/seo-pages";
import { ArticlesPublicPage } from "@/features/public-site/articles/articles-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.articles.title,
  description: pageSeo.articles.description,
  path: "/articles",
});

export default function ArticlesPage() {
  return <ArticlesPublicPage />;
}
