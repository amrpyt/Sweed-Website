import { loadContent } from "@/features/content/load";
import { homeProjects } from "@content/projects";
import { ProjectPaper } from "@/features/site/pages/paper";
import { draftMetadata } from "@/features/site/seo";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  await loadContent();
  const { slug } = await params;
  return homeProjects.find((project) => project.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  homeProjects.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props) {
  const { title, story, slug } = await find(props);
  return draftMetadata({
    title,
    description: story,
    route: `/portfolio/${slug}`,
  });
}

export default async function Page(props: Props) {
  return <ProjectPaper project={await find(props)} />;
}
