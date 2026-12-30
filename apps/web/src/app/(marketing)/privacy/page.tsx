import { privacyPage } from "@/content/legal-pages";
import { LegalPublicPage } from "@/features/public-site/pages/legal-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "الخصوصية - سويد",
  description: privacyPage.lead,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPublicPage lead={privacyPage.lead} paragraphs={privacyPage.paragraphs} title={privacyPage.title} />
  );
}
