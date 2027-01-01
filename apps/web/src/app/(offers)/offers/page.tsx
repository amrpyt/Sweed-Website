import { OffersPage } from "@/features/site/pages/offers";
import { pageMetadata } from "@/features/site/seo";

/* العرض اللي تاريخه عدى بيختفي من الصفحة خلال ساعة. */
export const revalidate = 3600;

export const metadata = pageMetadata("/offers");

export default OffersPage;
