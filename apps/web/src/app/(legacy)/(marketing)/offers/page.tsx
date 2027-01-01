import { pageSeo } from "@/content/seo-pages";
import { OffersPublicPage } from "@/features/public-site/offers/offers-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.offers.title,
  description: pageSeo.offers.description,
  path: "/offers",
});

export default function OffersPage() {
  return <OffersPublicPage />;
}
