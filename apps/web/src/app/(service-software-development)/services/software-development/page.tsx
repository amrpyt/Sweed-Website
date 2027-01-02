import { softwareDevelopment } from "@content/pages/service-software-development";
import { withContent } from "@/features/content/load";
import { SoftwareDevelopmentPage } from "@/features/site/pages/service-software-development";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/software-development");

export default withContent(SoftwareDevelopmentPage, () =>
  serviceData("/services/software-development", softwareDevelopment.faq.entries),
);
