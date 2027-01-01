import { withContent } from "@/features/content/load";
import { ContactPage } from "@/features/site/pages/contact";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/contact");

export default withContent(ContactPage);
