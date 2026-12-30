import type { Metadata } from "next";
import { HomePublicPage } from "@/features/homepage";

export const metadata: Metadata = {
  title: "سويد | استشارات إدارية وتسويقية وتنفيذ متكامل",
  description:
    "نفهم وضع مشروعك، نحدد الأولويات بالبيانات، وننفذ معاك بخطة ومؤشرات واضحة.",
  alternates: {
    canonical: "https://sweed.com/",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "https://sweed.com/",
    siteName: "SWEED",
    title: "سويد | استشارات إدارية وتسويقية وتنفيذ متكامل",
    description:
      "نفهم وضع مشروعك، نحدد الأولويات بالبيانات، وننفذ معاك بخطة ومؤشرات واضحة.",
    /* T14-5 القسم 9: صورة المشاركة بتتولد من app/opengraph-image.tsx،
       مش من صورة المبنى المرسومة بالكمبيوتر. */
  },
  twitter: {
    card: "summary_large_image",
    title: "سويد | استشارات إدارية وتسويقية وتنفيذ متكامل",
    description: "نفهم وضع مشروعك، نحدد الأولويات بالبيانات، وننفذ معاك بخطة ومؤشرات واضحة.",
  },
};

export default HomePublicPage;
