import { diagnosis } from "@content/pages/service-diagnosis";
import { withContent } from "@/features/content/load";
import { DiagnosisPage } from "@/features/site/pages/service-diagnosis";
import { pageMetadata } from "@/features/site/seo";
import { serviceData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/services/diagnosis");

export default withContent(DiagnosisPage, () =>
  serviceData("/services/diagnosis", diagnosis.faq.entries),
);
