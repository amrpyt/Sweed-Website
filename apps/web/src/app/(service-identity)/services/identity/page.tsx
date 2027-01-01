import { withContent } from "@/features/content/load";
import { IdentityPage } from "@/features/site/pages/service-identity";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/identity");

export default withContent(IdentityPage);
