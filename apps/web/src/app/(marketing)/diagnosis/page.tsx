import { pageSeo } from "@/content/seo-pages";
import { DiagnosisPublicPage } from "@/features/diagnosis/diagnosis-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.diagnosis.title,
  description: pageSeo.diagnosis.description,
  path: "/diagnosis",
});

export default function DiagnosisPage() {
  return <DiagnosisPublicPage />;
}
