import { pageSeo } from "@/content/seo-pages";
import { FaqPublicPage } from "@/features/public-site/pages/faq-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.faq.title,
  description: pageSeo.faq.description,
  path: "/faq",
});

export default function FaqPage() {
  return <FaqPublicPage />;
}
