import { withContent } from "@/features/content/load";
import { AboutPage } from "@/features/site/pages/about";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/about");

export default withContent(AboutPage);
