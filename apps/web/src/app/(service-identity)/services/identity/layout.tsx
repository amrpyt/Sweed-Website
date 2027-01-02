import type { Metadata } from "next";
import { identity } from "@content/pages/service-identity";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-identity.css";

export const metadata: Metadata = siteMetadata;

export default function IdentityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="service" active="services" name={identity.hero.strong}>
      {children}
    </SiteDocument>
  );
}
