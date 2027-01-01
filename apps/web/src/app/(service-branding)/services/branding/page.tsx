import { withContent } from "@/features/content/load";
import { BrandingPage } from "@/features/site/pages/service-branding";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/branding");

export default withContent(BrandingPage);
