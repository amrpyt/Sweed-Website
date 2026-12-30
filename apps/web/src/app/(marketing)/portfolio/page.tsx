import { portfolioHero } from "@/content/portfolio-page";
import { PortfolioPublicPage } from "@/features/public-site/portfolio/portfolio-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "أعمالنا - سويد",
  description: portfolioHero.lead,
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioPublicPage />;
}
