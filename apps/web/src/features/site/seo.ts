import type { Metadata } from "next";
import { seo, type SeoRoute } from "@content/seo";
import { loadContent } from "@/features/content/load";
import { siteConfig } from "@/content/site";
import { shareImage } from "./share-image";

/** المشترك بين كل الصفحات: عنوان الموقع الأساسي والأيقونة. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export async function pageMetadata(route: SeoRoute): Promise<Metadata> {
  await loadContent();
  return describe({ ...seo[route], route });
}

/** صفحة لسه ما اتعرضتش على صاحب المشروع، أو صفحة حملة: مقفولة عن جوجل دايما. */
export const draftMetadata = ({ title, ...page }: Described): Metadata => ({
  ...describe({ ...page, title: `${title}، سويد` }),
  robots: { index: false, follow: false },
});

type Described = { title: string; description: string; route: string };

export function describe({ title, description, route }: Described): Metadata {
  /* الصفحات اللي مش في seo.ts مالهاش صورة لوحدها، فبتاخد صورة الرئيسية. */
  const image = {
    url: shareImage(route in seo ? route : "/"),
    width: 1200,
    height: 630,
    alt: title,
  };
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
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
