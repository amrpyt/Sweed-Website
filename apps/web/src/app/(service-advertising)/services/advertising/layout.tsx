import type { Metadata } from "next";
import { advertising } from "@content/pages/service-advertising";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-advertising.css";

export const metadata: Metadata = siteMetadata;

export default function AdvertisingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument
      page="service"
      active="services"
      name={advertising.hero.strong}
    >
      {children}
    </SiteDocument>
  );
}
