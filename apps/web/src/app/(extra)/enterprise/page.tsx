import { enterprise } from "@content/pages/enterprise";
import { EnterprisePage } from "@/features/site/pages/enterprise";
import { draftMetadata } from "@/features/site/seo";

export const metadata = draftMetadata({
  title: enterprise.name,
  description: enterprise.text,
  route: "/enterprise",
});

export default EnterprisePage;
