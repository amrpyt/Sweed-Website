import { withContent } from "@/features/content/load";
import { ConsultingPage } from "@/features/site/pages/service-consulting";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/consulting");

export default withContent(ConsultingPage);
