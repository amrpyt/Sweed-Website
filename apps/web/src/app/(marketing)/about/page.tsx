import { aboutHero } from "@/content/about-page";
import { AboutPublicPage } from "@/features/public-site/pages/about-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "من نحن - سويد",
  description: aboutHero.lead,
  path: "/about",
});

export default function AboutPage() {
  return <AboutPublicPage />;
}
