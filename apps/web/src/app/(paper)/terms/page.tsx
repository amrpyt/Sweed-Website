import { terms } from "@content/legal";
import { LegalPaper } from "@/features/site/pages/paper";
import { pageMetadata } from "@/features/site/seo";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return <LegalPaper c={terms} />;
}
