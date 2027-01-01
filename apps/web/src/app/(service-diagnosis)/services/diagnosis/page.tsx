import { withContent } from "@/features/content/load";
import { DiagnosisPage } from "@/features/site/pages/service-diagnosis";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/diagnosis");

export default withContent(DiagnosisPage);
