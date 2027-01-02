import { withContent } from "@/features/content/load";
import { ServicesPage } from "@/features/site/pages/services";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services");

export default withContent(ServicesPage);
