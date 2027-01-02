import type { Metadata } from "next";
import { digitalMarketing } from "@content/pages/service-digital-marketing";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-digital-marketing.css";

export const metadata: Metadata = siteMetadata;

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument
      page="service"
      active="services"
      name={digitalMarketing.hero.strong}
    >
      {children}
    </SiteDocument>
  );
}
