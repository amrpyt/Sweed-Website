import type { Metadata } from "next";
import { seo, type SeoRoute } from "@content/seo";
import { siteConfig } from "@/content/site";

/** المشترك بين كل الصفحات: عنوان الموقع الأساسي والأيقونة. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/sweed-logo-official.svg", type: "image/svg+xml" },
      { url: "/sweed-logo.png", type: "image/png" },
    ],
    apple: "/sweed-logo.png",
  },
};

export function pageMetadata(route: SeoRoute): Metadata {
  const { title, description } = seo[route];
  return {
    title,
    description,
    alternates: { canonical: route },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: "سويد",
      url: route,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
