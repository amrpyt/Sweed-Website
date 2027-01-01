import { home } from "@content/pages/home";
import { withContent } from "@/features/content/load";
import { HomePage } from "@/features/site/pages/home";
import { pageMetadata } from "@/features/site/seo";
import { companyData, questionsData } from "@/features/site/structured-data";

export const generateMetadata = () => pageMetadata("/");

export default withContent(HomePage, () => [
  companyData(),
  questionsData(home.faq.faqItems),
]);
