import { pageSeo } from "@/content/seo-pages";
import { PortfolioPublicPage } from "@/features/public-site/portfolio/portfolio-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.portfolio.title,
  description: pageSeo.portfolio.description,
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioPublicPage />;
}
