import { loadContent } from "@/features/content/load";
import { measurement, privacy, recording } from "@content/legal";
import { analyticsIds } from "@/features/analytics/settings";
import { LegalPaper } from "@/features/site/pages/paper";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/privacy");

export default async function PrivacyPage() {
  await loadContent();
  const ids = analyticsIds();
  const sections = [
    ...privacy.sections,
    ...(ids?.google || ids?.meta ? [measurement] : []),
    ...(ids?.clarity ? [recording] : []),
  ];
  return <LegalPaper c={{ ...privacy, sections }} />;
}
