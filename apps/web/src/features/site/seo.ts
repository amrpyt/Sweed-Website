import type { Metadata } from "next";
import { seo, type SeoRoute } from "@content/seo";
import { loadContent } from "@/features/content/load";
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

function describe({ title, description, route }: Described): Metadata {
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
