import { productsHero } from "@/content/products-page";
import { ProductsPublicPage } from "@/features/products/products-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "معرض الشغل - سويد",
  description: productsHero.lead,
  path: "/products",
});

export default function ProductsPage() {
  return <ProductsPublicPage />;
}
