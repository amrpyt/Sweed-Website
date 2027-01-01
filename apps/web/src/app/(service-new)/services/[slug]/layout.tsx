import type { Metadata } from "next";
import { findNewService } from "@content/new-services";
import { loadContent } from "@/features/content/load";
import { siteMetadata } from "@/features/site/seo";
import { SiteDocument } from "@/features/site/shell/site-document";
import "@/styles/approved/service-consulting.css";
import "@/styles/approved/extra.css";

export const metadata: Metadata = siteMetadata;

export default async function NewServiceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  await loadContent();
  const service = findNewService((await params).slug);
  return (
    <SiteDocument page="service" active="services" name={service?.name}>
      {children}
    </SiteDocument>
  );
}
