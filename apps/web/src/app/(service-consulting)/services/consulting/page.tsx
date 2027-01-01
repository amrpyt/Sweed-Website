import { consulting } from "@content/pages/service-consulting";
import { withContent } from "@/features/content/load";
import { ConsultingPage } from "@/features/site/pages/service-consulting";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/consulting");

export default withContent(ConsultingPage, () =>
  serviceData("/services/consulting", consulting.faq.entries),
);
