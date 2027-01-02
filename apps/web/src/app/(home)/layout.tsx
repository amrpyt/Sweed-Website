import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/home.css";
import "@/styles/approved/home-motion.css";
import "@/styles/services-line.css";

export const metadata: Metadata = siteMetadata;

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="home" active="home">
      {children}
    </SiteDocument>
  );
}
