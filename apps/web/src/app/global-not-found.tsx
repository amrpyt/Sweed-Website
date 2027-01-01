import type { Metadata } from "next";
import { notFoundPage } from "@content/pages/states";
import { StatePage } from "@/features/site/pages/state";
import { siteMetadata } from "@/features/site/seo";
import { SiteDocument } from "@/features/site/shell/site-document";
import "@/styles/approved/article.css";
import "@/styles/approved/extra.css";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "الصفحة مش موجودة، سويد",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <SiteDocument page="article">
      <StatePage {...notFoundPage} />
    </SiteDocument>
  );
}
