import { offersHero } from "@/content/offers-page";
import { OffersPublicPage } from "@/features/public-site/offers/offers-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "الباقات - سويد",
  description: offersHero.lead,
  path: "/offers",
});

export default function OffersPage() {
  return <OffersPublicPage />;
}
