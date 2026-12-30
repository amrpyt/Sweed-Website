import { notFound } from "next/navigation";
import { getLandingPage, publishedLandingPages } from "@/content/landing";
import { LandingPage } from "@/features/landing/landing-page";
import { createPageMetadata } from "@/lib/seo";

/** T14-5 القسم 11: /go/[campaign]. مقفولة عن جوجل دايما. */

export function generateStaticParams() {
  return publishedLandingPages.map((page) => ({ campaign: page.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ campaign: string }> }) {
  const { campaign } = await params;
  const page = getLandingPage(campaign);
  if (!page) return {};

  return {
    ...createPageMetadata({ title: page.title, description: page.lead, path: `/go/${page.slug}` }),
    /* صفحات /go/* دايما noindex، وما تدخلش خريطة الموقع. */
    robots: { index: false, follow: false },
  };
}

export default async function CampaignLandingPage({ params }: { params: Promise<{ campaign: string }> }) {
  const { campaign } = await params;
  const page = getLandingPage(campaign);
  if (!page?.published) notFound();

  return <LandingPage page={page} />;
}
