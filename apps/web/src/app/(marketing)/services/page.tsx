import { pageSeo } from "@/content/seo-pages";
import { ServicesPublicPage } from "@/features/public-site/pages/services-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesPublicPage />;
}
