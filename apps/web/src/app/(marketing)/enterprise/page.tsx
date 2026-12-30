import { pageSeo } from "@/content/seo-pages";
import { EnterprisePublicPage } from "@/features/public-site/pages/enterprise-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.enterprise.title,
  description: pageSeo.enterprise.description,
  path: "/enterprise",
});

export default function EnterprisePage() {
  return <EnterprisePublicPage />;
}
