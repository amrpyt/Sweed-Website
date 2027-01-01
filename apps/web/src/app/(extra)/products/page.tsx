import { loadContent, withContent } from "@/features/content/load";
import { gallery } from "@content/pages/gallery";
import { GalleryPage } from "@/features/site/pages/gallery";
import { draftMetadata } from "@/features/site/seo";

export async function generateMetadata() {
  await loadContent();
  return draftMetadata({
  title: gallery.name,
  description: gallery.text,
  route: "/products",
});
}

export default withContent(GalleryPage);
