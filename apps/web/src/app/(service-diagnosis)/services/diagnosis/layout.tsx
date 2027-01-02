import type { Metadata } from "next";
import { diagnosis } from "@content/pages/service-diagnosis";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/service-diagnosis.css";

export const metadata: Metadata = siteMetadata;

export default function DiagnosisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="service" active="services" name={diagnosis.hero.strong}>
      {children}
    </SiteDocument>
  );
}
