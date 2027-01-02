import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/contact.css";

export const metadata: Metadata = siteMetadata;

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="contact" active="contact" name="اتصل بنا">
      {children}
    </SiteDocument>
  );
}
