import { withContent } from "@/features/content/load";
import { MediaPage } from "@/features/site/pages/service-media";
import { pageMetadata } from "@/features/site/seo";

export const generateMetadata = () => pageMetadata("/services/media");

export default withContent(MediaPage);
