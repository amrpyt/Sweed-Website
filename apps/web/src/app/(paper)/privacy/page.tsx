import { measurement, privacy } from "@content/legal";
import { analyticsIds } from "@/features/analytics/settings";
import { LegalPaper } from "@/features/site/pages/paper";
import { pageMetadata } from "@/features/site/seo";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  const sections = analyticsIds()
    ? [...privacy.sections, measurement]
    : privacy.sections;
  return <LegalPaper c={{ ...privacy, sections }} />;
}
