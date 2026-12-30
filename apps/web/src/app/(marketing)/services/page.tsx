import { servicesHero } from "@/content/services-page";
import { ServicesPublicPage } from "@/features/public-site/pages/services-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: servicesHero.title,
  description: servicesHero.lead,
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesPublicPage />;
}
