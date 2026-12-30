"use client";

import Link from "next/link";
import { L12FilterableGallery, L2CompactPageHeader, L9SplitForm } from "@/components/sections";
import { MediaBlock } from "@/components/ui/media-block";
import {
  portfolioCard,
  portfolioFilters,
  portfolioForm,
  portfolioHero,
} from "@/content/portfolio-page";
import { projects } from "@/content/projects";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./portfolio-public-page.module.css";

/** T14-5 القسم 8.5: أعمالنا، 3 أقسام بدل 9. */

const sectors = [...new Set(projects.map((project) => project.sector))];
const groups = [...new Set(projects.map((project) => project.group))];

const filterGroups = [
  {
    id: "sector",
    label: portfolioFilters.sectorLabel,
    options: [
      { id: "all", label: portfolioFilters.all },
      ...sectors.map((sector) => ({ id: sector, label: sector })),
    ],
  },
  {
    id: "service",
    label: portfolioFilters.serviceLabel,
    options: [
      { id: "all", label: portfolioFilters.all },
      ...groups.map((group) => ({ id: group, label: group })),
    ],
  },
];

const items = projects.map((project) => ({ ...project, id: project.slug }));

export function PortfolioPublicPage() {
  return (
    <>
      <LegacyHeader page="portfolio" />
      <main id="main">
        {/* ——— 1 العنوان، L2، من غير حركة ——— */}
        <L2CompactPageHeader id="top" lead={portfolioHero.lead} title={portfolioHero.title} tone="panel" />

        {/* ——— 2 المشاريع، L12، M7 و M10 ——— */}
        <L12FilterableGallery
          empty={portfolioFilters.empty}
          filterGroups={filterGroups}
          hideTitle
          id="work"
          items={items}
          matches={(project, selected) =>
            (selected.sector === "all" || project.sector === selected.sector) &&
            (selected.service === "all" || project.group === selected.service)
          }
          renderItem={(project) => (
            <Link className={styles.card} href={`/portfolio/${project.slug}`} prefetch={false}>
              {project.images[0] ? (
                <MediaBlock
                  alt={project.images[0].alt}
                  placeholder="project-media"
                  ratio="project"
                  src={project.images[0].src}
                />
              ) : (
                <MediaBlock placeholder="project-media" ratio="project" />
              )}
              <h3>{project.title}</h3>
              <p className={styles.cardSector}>{project.sector}</p>
              <p className={styles.cardLine}>{project.line}</p>
              <span className={styles.cardAction}>{portfolioCard.action}</span>
            </Link>
          )}
          title="كل المشاريع"
          tone="light"
        />

        {/* ——— 3 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="portfolio" source="portfolio-final" />}
          id="contact"
          lead={portfolioForm.lead}
          title={portfolioForm.title}
          tone="lilac"
        />
      </main>
      <LegacyFooter />
    </>
  );
}
