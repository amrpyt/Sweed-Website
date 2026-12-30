import { SiteBreadcrumb } from "@/components/layout/site-breadcrumb";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { SitePageKey } from "@/components/layout/site-routes";
import { SectionHashSync } from "../client/section-hash-sync";

export function PublicPageShell({
  page,
  sectionIds,
  showBreadcrumb = true,
  children,
}: {
  page: SitePageKey;
  sectionIds?: string[];
  showBreadcrumb?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader page={page} />
      {showBreadcrumb ? <SiteBreadcrumb page={page} /> : null}
      {sectionIds?.length ? <SectionHashSync sectionIds={sectionIds} /> : null}
      {children}
      <SiteFooter />
    </>
  );
}
