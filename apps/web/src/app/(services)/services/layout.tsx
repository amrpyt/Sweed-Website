import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/services.css";

export const metadata: Metadata = siteMetadata;

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="services" active="services" name="خدماتنا">
      {children}
    </SiteDocument>
  );
}
