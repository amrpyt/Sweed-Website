import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/about.css";

export const metadata: Metadata = siteMetadata;

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="about" active="about" name="من نحن">
      {children}
    </SiteDocument>
  );
}
