import { withContent } from "@/features/content/load";
import { ArticlesPage } from "@/features/site/pages/articles";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/articles");

export default withContent(ArticlesPage);
