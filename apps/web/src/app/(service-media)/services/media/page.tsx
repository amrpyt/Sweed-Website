import { media } from "@content/pages/service-media";
import { withContent } from "@/features/content/load";
import { MediaPage } from "@/features/site/pages/service-media";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/media");

export default withContent(MediaPage, () =>
  serviceData("/services/media", media.faq.entries),
);
