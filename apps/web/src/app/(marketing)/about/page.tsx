import { pageSeo } from "@/content/seo-pages";
import { AboutPublicPage } from "@/features/public-site/pages/about-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.about.title,
  description: pageSeo.about.description,
  path: "/about",
});

export default function AboutPage() {
  return <AboutPublicPage />;
}
