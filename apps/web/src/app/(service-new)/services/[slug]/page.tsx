import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { findNewService } from "@content/new-services";
import { loadContent } from "@/features/content/load";
import { publishedServices } from "@/features/content/published";
import { JsonLd } from "@/features/site/json-ld";
import { NewServicePage } from "@/features/site/pages/service-new";
import { describe } from "@/features/site/seo";
import { describeService } from "@/features/site/structured-data";

type Props = { params: Promise<{ slug: string }> };

/* الخدمة المنشورة بتتبني مع الموقع، واللي تتنشر بعد كده بتتبني مع أول زيارة. */
export const generateStaticParams = async () =>
  (await publishedServices())
    .filter(({ shown }) => shown)
    .map(({ slug }) => ({ slug }));

/** المخفية والناقصة بيشوفها المحرر في المعاينة بس. */
async function find({ params }: Props) {
  await loadContent();
  const service = findNewService((await params).slug);
  return service && (service.shown || (await draftMode()).isEnabled)
    ? service
    : notFound();
}

export async function generateMetadata(props: Props) {
  const { seo, route } = await find(props);
  return describe({ ...seo, route });
}

export default async function Page(props: Props) {
  const service = await find(props);
  return (
    <>
      <NewServicePage service={service} />
      <JsonLd
        items={describeService(
          service.route,
          service.name,
          service.seo.description,
          service.sections.faq?.entries ?? [],
        )}
      />
    </>
  );
}
