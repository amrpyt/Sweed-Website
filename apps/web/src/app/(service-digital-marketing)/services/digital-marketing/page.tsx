import { withContent } from "@/features/content/load";
import { DigitalMarketingPage } from "@/features/site/pages/service-digital-marketing";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/digital-marketing");

export default withContent(DigitalMarketingPage);
