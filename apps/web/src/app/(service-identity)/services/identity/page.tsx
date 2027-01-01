import { identity } from "@content/pages/service-identity";
import { withContent } from "@/features/content/load";
import { IdentityPage } from "@/features/site/pages/service-identity";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/identity");

export default withContent(IdentityPage, () =>
  serviceData("/services/identity", identity.faq.entries),
);
