import Link from "next/link";
import { Motion } from "@/components/motion";
import { L1ColorBlockSplitHero, L4EqualCardGrid, L9SplitForm, SectionShell } from "@/components/sections";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { MediaBlock } from "@/components/ui/media-block";
import { getPlaceholder } from "@/content/placeholders";
import { projectPageSections } from "@/content/portfolio-page";
import type { Project } from "@/content/projects";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./portfolio-public-page.module.css";

/**
 * T14-5 القسم 8.5: صفحة كل مشروع. أول الصفحة L1، وبعده تلات كروت L4،
 * وبعده الصور، وبعده الفورم. السطر اللي في القسم 5 بيتكتب في "عملنا إيه"،
 * والمشكلة والنتيجة بيفضلوا بالكلام المؤقت من القسم 10.
 */

export function ProjectDetailPublicPage({ project }: { project: Project }) {
  const cards = [
    { id: "problem", title: projectPageSections.problem, body: getPlaceholder("project-problem"), placeholder: "project-problem" },
    { id: "work", title: projectPageSections.work, body: project.line, placeholder: undefined },
    { id: "result", title: projectPageSections.result, body: getPlaceholder("project-result"), placeholder: "project-result" },
  ] as const;

  return (
    <>
      <LegacyHeader page="portfolio" />
      <main id="main">
        <L1ColorBlockSplitHero
          actions={
            <Link
              className={getBrandActionButtonClassName({ variant: "secondary" })}
              href="/portfolio"
              prefetch={false}
            >
              <BrandActionButtonContent>{projectPageSections.back}</BrandActionButtonContent>
            </Link>
          }
          blockSurface="#ddd3ef"
          eyebrow={project.sector}
          id="top"
          title={project.title}
        />

        <L4EqualCardGrid hideTitle id="story" title={`${project.title}: ${projectPageSections.problem} و${projectPageSections.work} و${projectPageSections.result}`} tone="panel">
          {cards.map((card, index) => (
            <Motion className={styles.card} code="M1" index={index} key={card.id}>
              <h2>{card.title}</h2>
              <p className={styles.cardLine} data-placeholder={card.placeholder}>
                {card.body}
              </p>
            </Motion>
          ))}
        </L4EqualCardGrid>

        <SectionShell id="media" tone="light">
          <h2 className="sweed-visually-hidden">{projectPageSections.mediaTitle}</h2>
          <div className={styles.mediaGrid}>
            {project.images.length > 0 ? (
              project.images.map((image) => (
                <MediaBlock alt={image.alt} key={image.src} ratio="project" src={image.src} />
              ))
            ) : (
              <MediaBlock placeholder="project-media" ratio="wide" />
            )}
          </div>
        </SectionShell>

        <L9SplitForm
          form={<LeadForm page="portfolio-project" source={`project-${project.slug}`} />}
          id="contact"
          lead={projectPageSections.formLead}
          title={projectPageSections.formTitle}
          tone="lilac"
        />
      </main>
      <LegacyFooter />
    </>
  );
}
