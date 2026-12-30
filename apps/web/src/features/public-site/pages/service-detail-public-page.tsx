import Link from "next/link";
import {
  L16ChecklistSplit,
  L1ColorBlockSplitHero,
  L20SplitSection,
  L4EqualCardGrid,
  L5NumberedTimeline,
  L8AccordionFaq,
  L9SplitForm,
} from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { MediaBlock } from "@/components/ui/media-block";
import { getCatalog } from "@/content/catalog";
import { getPlaceholder } from "@/content/placeholders";
import { projects } from "@/content/projects";
import { type ServicePage, servicePageSections } from "@/content/service-pages";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./service-detail-public-page.module.css";

/**
 * T14-5 القسم 8.3: ملف واحد بيعرض الستة صفحات من content/service-pages.ts.
 * 7 أقسام بنفس الترتيب في كل صفحة: L1، L16، L4، L5، L20، L8، L9.
 */

export function ServiceDetailPublicPage({ page }: { page: ServicePage }) {
  const catalog = getCatalog();
  const pageServices = page.serviceIds
    .map((id) => catalog.services.find((service) => service.id === id))
    .filter((service): service is NonNullable<typeof service> => service !== undefined);

  /* القسم 5 "مشروع واحد من نفس القسم": أول مشروع في نفس المجال. */
  const example = projects.find((project) => project.group === page.projectGroup) ?? projects[0];

  return (
    <>
      <LegacyHeader page="services" />
      <main id="main">
        {/* ——— 1 أول الصفحة، L1، M2 و M3 ——— */}
        <L1ColorBlockSplitHero
          actions={
            <Link
              className={getBrandActionButtonClassName({ variant: "primary" })}
              href={servicePageSections.heroAction.href}
              prefetch={false}
            >
              <BrandActionButtonContent>{servicePageSections.heroAction.label}</BrandActionButtonContent>
            </Link>
          }
          blockSurface={page.blockSurface}
          eyebrow={page.eyebrow}
          id="top"
          lead={page.lead}
          title={page.title}
        />

        {/* ——— 2 المشكلة، L16، M5 على أول كلمتين ——— */}
        <L16ChecklistSplit
          highlight={page.problem.highlight}
          id="problem"
          items={page.problem.points}
          title={page.problem.title}
          tone="panel"
        />

        {/* ——— 3 هتستلم إيه، L4، M1 ——— */}
        <L4EqualCardGrid
          actions={
            page.extraLink ? (
              <Link
                className={getBrandActionButtonClassName({ variant: "secondary" })}
                href={page.extraLink.href}
                prefetch={false}
              >
                <BrandActionButtonContent>{page.extraLink.label}</BrandActionButtonContent>
              </Link>
            ) : null
          }
          id="deliverables"
          title={servicePageSections.deliverables}
          tone="light"
        >
          {pageServices.map((service) => (
            <article className={styles.card} key={service.id}>
              <h3>{service.name}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <h4>{servicePageSections.deliverables}</h4>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.cardDuration}>{service.duration}</p>
              <Link
                className={[getBrandActionButtonClassName({ variant: "primary" }), styles.cardAction].join(" ")}
                href={`/contact?service=${service.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>{servicePageSections.requestAction}</BrandActionButtonContent>
              </Link>
            </article>
          ))}
          {/* التسويق الشهري بمستوياته التلاتة، زي ما جدول القسم 8.3 بيقول. */}
          {page.monthlyTiers
            ? catalog.monthlyPackages.map((tier) => (
                <article className={styles.card} key={tier.id}>
                  <h3>{tier.name}</h3>
                  <p className={styles.cardDescription}>{tier.promise}</p>
                  <h4>{servicePageSections.deliverables}</h4>
                  <ul>
                    {tier.monthly.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className={styles.cardDuration}>{tier.duration}</p>
                  <Link
                    className={[getBrandActionButtonClassName({ variant: "primary" }), styles.cardAction].join(" ")}
                    href={`/contact?service=${tier.id}`}
                    prefetch={false}
                  >
                    <BrandActionButtonContent>{servicePageSections.requestAction}</BrandActionButtonContent>
                  </Link>
                </article>
              ))
            : null}
        </L4EqualCardGrid>

        {/* ——— 4 إزاي بنشتغل، L5، M4 ——— */}
        <L5NumberedTimeline
          id="steps"
          steps={page.steps.map((step, index) => ({ id: `${page.slug}-${index}`, title: step }))}
          title={servicePageSections.stepsTitle}
          tone="panel"
        />

        {/* ——— 5 مثال من شغلنا، L20، M1 ——— */}
        {example ? (
          <L20SplitSection
            actions={
              <Link
                className={getBrandActionButtonClassName({ variant: "secondary" })}
                href="/portfolio"
                prefetch={false}
              >
                <BrandActionButtonContent>{servicePageSections.exampleAction}</BrandActionButtonContent>
              </Link>
            }
            aside={<MediaBlock placeholder="project-media" ratio="project" />}
            id="example"
            title={servicePageSections.exampleTitle}
            tone="light"
          >
            <h3 className={styles.exampleName}>{example.title}</h3>
            <p className={styles.exampleSector}>{example.sector}</p>
            {/* القسم 10 بند 5: نتيجة المشروع كلام مؤقت لحد ما تتبعت */}
            <p data-placeholder="project-problem">{getPlaceholder("project-problem")}</p>
          </L20SplitSection>
        ) : null}

        {/* ——— 6 الأسئلة، L8، M6 ——— */}
        <L8AccordionFaq id="faq" title={servicePageSections.faqTitle} tone="panel">
          <Accordion
            items={page.faq.map((item) => ({
              id: `${page.slug}-${item.question}`,
              title: item.question,
              body: item.answer,
            }))}
            label={servicePageSections.faqTitle}
          />
        </L8AccordionFaq>

        {/* ——— 7 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page={page.slug} serviceId={page.serviceIds[0]} source="service-detail" />}
          id="contact"
          lead={page.form.lead}
          title={page.form.title}
          tone="lilac"
        />
      </main>
      <LegacyFooter />
    </>
  );
}
