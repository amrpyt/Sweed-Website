import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/portfolio.css";

export const metadata: Metadata = siteMetadata;

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="portfolio" active="portfolio" name="أعمالنا">
      {children}
    </SiteDocument>
  );
}
