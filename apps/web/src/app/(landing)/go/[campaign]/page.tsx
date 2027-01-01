import { loadContent } from "@/features/content/load";
import { campaigns } from "@content/pages/landing";
import { LandingPage } from "@/features/site/pages/landing";
import { draftMetadata } from "@/features/site/seo";

type Props = { params: Promise<{ campaign: string }> };

const find = async ({ params }: Props) => {
  await loadContent();
  const { campaign } = await params;
  return campaigns.find(({ slug }) => slug === campaign)!;
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  campaigns.map(({ slug }) => ({ campaign: slug }));

/* صفحات الحملات مقفولة عن جوجل دايما. */
export async function generateMetadata(props: Props) {
  const { title, text, slug } = await find(props);
  return draftMetadata({
    title: title.join(" "),
    description: text,
    route: `/go/${slug}`,
  });
}

export default async function Page(props: Props) {
  return <LandingPage campaign={await find(props)} />;
}
