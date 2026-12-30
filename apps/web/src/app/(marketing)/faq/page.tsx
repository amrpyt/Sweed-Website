import { faqHero } from "@/content/faq-page";
import { FaqPublicPage } from "@/features/public-site/pages/faq-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "الأسئلة الشائعة - سويد",
  description: faqHero.lead,
  path: "/faq",
});

export default function FaqPage() {
  return <FaqPublicPage />;
}
