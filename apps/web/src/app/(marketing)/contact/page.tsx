import { pageSeo } from "@/content/seo-pages";
import { ContactPublicPage } from "@/features/public-site/pages/contact-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPublicPage />;
}
