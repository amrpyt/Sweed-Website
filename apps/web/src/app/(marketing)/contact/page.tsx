import { contactHero } from "@/content/contact-page";
import { ContactPublicPage } from "@/features/public-site/pages/contact-public-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "تواصل معنا - سويد",
  description: contactHero.lead,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPublicPage />;
}
