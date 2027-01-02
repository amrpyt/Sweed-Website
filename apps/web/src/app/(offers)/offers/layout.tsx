import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/offers.css";

export const metadata: Metadata = siteMetadata;

export default function OffersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="offers" first="1" active="offers" name="العروض">
      {children}
    </SiteDocument>
  );
}
