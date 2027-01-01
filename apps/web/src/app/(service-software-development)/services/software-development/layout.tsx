import type { Metadata } from "next";
import { softwareDevelopment } from "@content/pages/service-software-development";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-software-development.css";

export const metadata: Metadata = siteMetadata;

export default function SoftwareDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument
      page="service"
      active="services"
      name={softwareDevelopment.hero.strong}
    >
      {children}
    </SiteDocument>
  );
}
