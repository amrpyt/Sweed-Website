import type { Metadata } from "next";
import { media } from "@content/pages/service-media";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-media.css";

export const metadata: Metadata = siteMetadata;

export default function MediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="service" active="services" name={media.hero.strong}>
      {children}
    </SiteDocument>
  );
}
