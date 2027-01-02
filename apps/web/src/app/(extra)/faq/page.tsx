import { loadContent, withContent } from "@/features/content/load";
import { faqPage } from "@content/faq";
import { FaqPage } from "@/features/site/pages/faq";
import { draftMetadata } from "@/features/site/seo";

export async function generateMetadata() {
  await loadContent();
  return draftMetadata({
  title: faqPage.name,
  description: faqPage.text,
  route: "/faq",
});
}

export default withContent(FaqPage);
