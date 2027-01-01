import { withContent } from "@/features/content/load";
import { OffersPage } from "@/features/site/pages/offers";
import { pageMetadata } from "@/features/site/seo";

/* العرض اللي تاريخه عدى بيختفي من الصفحة خلال ساعة. */
export const revalidate = 3600;

export const generateMetadata = () => pageMetadata("/offers");

export default withContent(OffersPage);
