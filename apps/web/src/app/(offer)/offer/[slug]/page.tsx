import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { findOfferPage } from "@content/new-offer-pages";
import { loadContent } from "@/features/content/load";
import { publishedOfferPages } from "@/features/content/published";
import { OfferPageView } from "@/features/site/pages/offer-page";
import { draftMetadata } from "@/features/site/seo";

type Props = { params: Promise<{ slug: string }> };

/* المنشورة بتتبني مع الموقع، واللي تتنشر بعد كده بتتبني مع أول زيارة. */
export const generateStaticParams = async () =>
  (await publishedOfferPages())
    .filter(({ shown }) => shown)
    .map(({ slug }) => ({ slug }));
/* العرض اللي ميعاده خلص بيتقفل على السيرفر كمان، والزائر اللي فاتح الصفحة بيتقفل عنده لحظتها. */
export const revalidate = 3600;

/** المخفية والناقصة بيشوفها المحرر في المعاينة بس. */
async function find({ params }: Props) {
  await loadContent();
  const { slug } = await params;
  const offer = findOfferPage(slug);
  return offer && (offer.shown || (await draftMode()).isEnabled)
    ? offer
    : notFound();
}

/* مقفولة عن جوجل دايما: الزائر بييجي من الإعلان، والبحث ليه صفحات الموقع. */
export async function generateMetadata(props: Props) {
  const { seo, route } = await find(props);
  return draftMetadata({ ...seo, route });
}

export default async function Page(props: Props) {
  return <OfferPageView offer={await find(props)} />;
}
