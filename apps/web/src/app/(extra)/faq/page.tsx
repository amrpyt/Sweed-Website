import { faqPage } from "@content/faq";
import { FaqPage } from "@/features/site/pages/faq";
import { draftMetadata } from "@/features/site/seo";

export const metadata = draftMetadata({
  title: faqPage.name,
  description: faqPage.text,
  route: "/faq",
});

export default FaqPage;
