import { sweedBrand } from "@sweed/brand";

export const siteConfig = {
  name: sweedBrand.name,
  /* القسم 11: العنوان من المتغير، ولحد ما الدومين يتأكد القيمة
     المؤقتة هي لينك فيرسل. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sweed-website.vercel.app",
  description:
    "SWEED builds digital systems, marketing websites, and AI-ready automation demos for growing businesses.",
  locale: sweedBrand.locale,
};
