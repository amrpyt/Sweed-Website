import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-consulting.css";
import "@/styles/approved/extra.css";

export const metadata: Metadata = siteMetadata;

export default function ExtraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteDocument page="service">{children}</SiteDocument>;
}
