import { loadContent, withContent } from "@/features/content/load";
import { enterprise } from "@content/pages/enterprise";
import { EnterprisePage } from "@/features/site/pages/enterprise";
import { draftMetadata } from "@/features/site/seo";

export async function generateMetadata() {
  await loadContent();
  return draftMetadata({
  title: enterprise.name,
  description: enterprise.text,
  route: "/enterprise",
});
}

export default withContent(EnterprisePage);
