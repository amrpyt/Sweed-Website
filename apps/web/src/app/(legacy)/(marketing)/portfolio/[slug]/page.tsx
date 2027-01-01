import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectDetailPublicPage } from "@/features/public-site/portfolio/project-detail-public-page";
import { createPageMetadata } from "@/lib/seo";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};

  return {
    ...createPageMetadata({
      title: `${project.title} - سويد`,
      description: project.line,
      path: `/portfolio/${slug}`,
    }),
    /* القسم 8.5: "كل صفحة مشروع noindex لحد ما placeholder تبقى false". */
    ...(project.placeholder ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return <ProjectDetailPublicPage project={project} />;
}
