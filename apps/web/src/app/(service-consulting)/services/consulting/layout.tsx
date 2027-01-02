import type { Metadata } from "next";
import { consulting } from "@content/pages/service-consulting";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-consulting.css";

export const metadata: Metadata = siteMetadata;

export default function ConsultingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument
      page="service"
      active="services"
      name={consulting.hero.strong}
    >
      {children}
    </SiteDocument>
  );
}
