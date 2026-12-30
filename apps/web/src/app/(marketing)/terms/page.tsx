import { termsPage } from "@/content/legal-pages";
import { LegalPublicPage } from "@/features/public-site/pages/legal-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "الشروط - سويد",
  description: termsPage.lead,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPublicPage lead={termsPage.lead} paragraphs={termsPage.paragraphs} title={termsPage.title} />;
}
