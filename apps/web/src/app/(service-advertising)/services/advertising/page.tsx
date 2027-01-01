import { advertising } from "@content/pages/service-advertising";
import { withContent } from "@/features/content/load";
import { AdvertisingPage } from "@/features/site/pages/service-advertising";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/advertising");

export default withContent(AdvertisingPage, () =>
  serviceData("/services/advertising", advertising.faq.entries),
);
