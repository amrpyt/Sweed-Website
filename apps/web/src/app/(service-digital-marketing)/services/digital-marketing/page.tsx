import { digitalMarketing } from "@content/pages/service-digital-marketing";
import { withContent } from "@/features/content/load";
import { DigitalMarketingPage } from "@/features/site/pages/service-digital-marketing";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/digital-marketing");

export default withContent(DigitalMarketingPage, () =>
  serviceData("/services/digital-marketing", digitalMarketing.faq.entries),
);
