import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getServicePage, servicePages } from "@/content/service-pages";
import { ServiceDetailPublicPage } from "@/features/public-site/pages/service-detail-public-page";
import { createPageMetadata } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  return createPageMetadata({
    title: `${page.eyebrow} - سويد`,
    description: page.lead,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;

  /* الاسم القديم بيفضل شغال، بيوديك على الجديد. */
  if (slug === "development") permanentRedirect("/services/software-development");

  const page = getServicePage(slug);
  if (!page) notFound();

  return <ServiceDetailPublicPage page={page} />;
}
