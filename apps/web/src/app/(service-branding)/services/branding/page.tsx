import { branding } from "@content/pages/service-branding";
import { withContent } from "@/features/content/load";
import { BrandingPage } from "@/features/site/pages/service-branding";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/branding");

export default withContent(BrandingPage, () =>
  serviceData("/services/branding", branding.faq.entries),
);
