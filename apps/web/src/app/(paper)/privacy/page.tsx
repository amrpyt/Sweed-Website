import { loadContent } from "@/features/content/load";
import { measurement, privacy } from "@content/legal";
import { analyticsIds } from "@/features/analytics/settings";
import { LegalPaper } from "@/features/site/pages/paper";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/privacy");

export default async function PrivacyPage() {
  await loadContent();
  const sections = analyticsIds()
    ? [...privacy.sections, measurement]
    : privacy.sections;
  return <LegalPaper c={{ ...privacy, sections }} />;
}
