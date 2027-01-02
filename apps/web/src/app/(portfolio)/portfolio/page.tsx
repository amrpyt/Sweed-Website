import { withContent } from "@/features/content/load";
import { PortfolioPage } from "@/features/site/pages/portfolio";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/portfolio");

export default withContent(PortfolioPage);
