import { gallery } from "@content/pages/gallery";
import { GalleryPage } from "@/features/site/pages/gallery";
import { draftMetadata } from "@/features/site/seo";

export const metadata = draftMetadata({
  title: gallery.name,
  description: gallery.text,
  route: "/products",
});

export default GalleryPage;
