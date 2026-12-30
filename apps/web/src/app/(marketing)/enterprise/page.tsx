import { enterpriseHero } from "@/content/enterprise-page";
import { EnterprisePublicPage } from "@/features/public-site/pages/enterprise-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "الشركات الكبيرة - سويد",
  description: enterpriseHero.lead,
  path: "/enterprise",
});

export default function EnterprisePage() {
  return <EnterprisePublicPage />;
}
