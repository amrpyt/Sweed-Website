import { withContent } from "@/features/content/load";
import { HomePage } from "@/features/site/pages/home";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/");

export default withContent(HomePage);
