import { diagnosisHero } from "@/content/diagnosis-page";
import { DiagnosisPublicPage } from "@/features/diagnosis/diagnosis-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "جلسة التشخيص - سويد",
  description: diagnosisHero.lead,
  path: "/diagnosis",
});

export default function DiagnosisPage() {
  return <DiagnosisPublicPage />;
}
