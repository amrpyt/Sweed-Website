import { loadReads, withContent } from "@/features/content/load";
import { ArticlesPage } from "@/features/site/pages/articles";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/articles");

const Content = withContent(ArticlesPage);

export default async function Page() {
  await loadReads();
  return <Content />;
}
