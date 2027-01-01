import { withContent } from "@/features/content/load";
import { AdvertisingPage } from "@/features/site/pages/service-advertising";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/advertising");

export default withContent(AdvertisingPage);
