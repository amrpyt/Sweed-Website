"use client";

import Image from "next/image";
import Link from "next/link";
import {
  L4EqualCardGrid,
  L5NumberedTimeline,
  L8AccordionFaq,
  L9SplitForm,
  L15StatementBlock,
  L16ChecklistSplit,
  L17StickyBottomBar,
} from "@/components/sections";
import { Motion } from "@/components/motion";
import { Accordion } from "@/components/ui/accordion";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { company, getSessionOfferText } from "@/content/company";
import { landingFaq, type LandingPage } from "@/content/landing";
import { getPlaceholder } from "@/content/placeholders";
import { reviews } from "@/content/reviews";
import { LeadForm } from "@/features/lead-form/lead-form";
import styles from "./landing-page.module.css";

/**
 * T14-5 القسم 11: قالب صفحات الهبوط. من غير قايمة ومن غير فوتر كبير:
 * اللوجو فوق يمين، وآخر سطر فيه الاسم ولينك الخصوصية. وزرار واحد
 * متكرر بينزل على الفورم.
 */
export function LandingPage({ page }: { page: LandingPage }) {
  const offer = getSessionOfferText();
  const firstReview = reviews[0];

  return (
    <>
      <header className={styles.bar}>
        <Link aria-label={company.name} href="/">
          <Image alt="" height={28} priority src="/sweed-logo-official.svg" width={96} />
        </Link>
      </header>

      <main id="main">
        {/* ——— 1 أول الشاشة، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={
            <LeadForm
              hideTitle
              page={`go/${page.slug}`}
              campaign={`go/${page.slug}`}
              packageId={page.preselect?.kind === "package" ? page.preselect.id : undefined}
              serviceId={page.preselect?.kind === "service" ? page.preselect.id : undefined}
              source={`landing-${page.slug}`}
              submitLabel={page.action}
            />
          }
          headingLevel="h1"
          id="top"
          lead={page.lead}
          title={page.title}
          tone="lilac"
        >
          {offer ? <p className={styles.offer}>{offer}</p> : null}
        </L9SplitForm>

        {/* ——— 2 المشكلة، L16، M5 ——— */}
        <L16ChecklistSplit
          highlight="حاصلة معاك"
          id="problem"
          items={page.problem.points}
          title={page.problem.title}
          tone="panel"
        />

        {/* ——— 3 هتطلع بإيه، L4، M1 ——— */}
        <L4EqualCardGrid id="outcome" title={page.outcome.title} tone="light">
          {page.outcome.points.map((point, index) => (
            <Motion className={styles.card} code="M1" index={index} key={point}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{point}</h3>
            </Motion>
          ))}
        </L4EqualCardGrid>

        {/* ——— 4 تلات خطوات، L5، M4 ——— */}
        <L5NumberedTimeline
          id="steps"
          steps={page.steps.items.map((step, index) => ({ id: `go-step-${index + 1}`, title: step }))}
          title={page.steps.title}
          tone="panel"
        />

        {/* ——— 5 ليه سويد، L15، من غير حركة ——— */}
        <L15StatementBlock id="why" statement={page.why} tone="light" />
        <section className={styles.voice} data-sweed-tone="light">
          {/* N8: أول رأي من content/reviews.ts، ولو فاضي فالمؤقت. */}
          {firstReview ? (
            <figure>
              <blockquote>{firstReview.text}</blockquote>
              <figcaption>
                <span>{firstReview.name}</span>
                <span>{firstReview.activity}</span>
              </figcaption>
            </figure>
          ) : (
            <figure data-placeholder="testimonial-quote">
              <blockquote>{getPlaceholder("testimonial-quote")}</blockquote>
              <figcaption>
                <span data-placeholder="testimonial-name">{getPlaceholder("testimonial-name")}</span>
                <span data-placeholder="testimonial-activity">{getPlaceholder("testimonial-activity")}</span>
              </figcaption>
            </figure>
          )}
        </section>

        {/* ——— 6 أسئلة، L8، M6 ——— */}
        <L8AccordionFaq hideTitle id="faq" title="أسئلة" tone="panel">
          <Accordion
            items={landingFaq.map((item) => ({
              id: item.question,
              title: item.question,
              body: <p>{item.answer}</p>,
            }))}
            label="أسئلة"
          />
        </L8AccordionFaq>

        {/* ——— 7 شريط ثابت، L17، M15 ——— */}
        <L17StickyBottomBar>
          <a className={getBrandActionButtonClassName({ variant: "primary" })} href="#top">
            <BrandActionButtonContent>{page.action}</BrandActionButtonContent>
          </a>
        </L17StickyBottomBar>
      </main>

      <footer className={styles.foot}>
        <span>{company.name}</span>
        <Link href="/privacy">الخصوصية</Link>
      </footer>
    </>
  );
}
