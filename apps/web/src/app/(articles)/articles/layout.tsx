import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/articles.css";

export const metadata: Metadata = siteMetadata;

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="articles" active="articles" name="المقالات">
      {children}
    </SiteDocument>
  );
}
