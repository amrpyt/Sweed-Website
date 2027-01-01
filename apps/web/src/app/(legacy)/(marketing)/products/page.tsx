import { pageSeo } from "@/content/seo-pages";
import { ProductsPublicPage } from "@/features/products/products-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.products.title,
  description: pageSeo.products.description,
  path: "/products",
});

export default function ProductsPage() {
  return <ProductsPublicPage />;
}
