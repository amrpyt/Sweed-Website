import type { Metadata } from "next";
import { branding } from "@content/pages/service-branding";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-branding.css";

export const metadata: Metadata = siteMetadata;

export default function BrandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="service" active="services" name={branding.hero.strong}>
      {children}
    </SiteDocument>
  );
}
