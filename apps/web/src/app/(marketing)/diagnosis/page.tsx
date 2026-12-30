import { diagnosisPage } from "@/content/diagnosis";
import { DiagnosisPage } from "@/features/diagnosis/diagnosis-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: diagnosisPage.seo.title,
  description: diagnosisPage.seo.description,
  path: "/diagnosis",
});

export default DiagnosisPage;
