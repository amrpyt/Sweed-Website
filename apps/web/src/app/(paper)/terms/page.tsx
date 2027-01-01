import { loadContent } from "@/features/content/load";
import { terms } from "@content/legal";
import { LegalPaper } from "@/features/site/pages/paper";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/terms");

export default async function TermsPage() {
  await loadContent();
  return <LegalPaper c={terms} />;
}
