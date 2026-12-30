"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Motion } from "@/components/motion";
import {
  L2CompactPageHeader,
  L4EqualCardGrid,
  L6PricingCards,
  L7ComparisonTable,
  L8AccordionFaq,
  L9SplitForm,
  featuredTierClassName,
} from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { brandPackages, brandPackagesComparison, brandPackagesNotes, monthlyPackages } from "@/content/catalog";
import { getFaqByGroup } from "@/content/faq";
import { offersBrand, offersFaq, offersForm, offersHero, offersMonthly } from "@/content/offers-page";
import { LeadForm } from "@/features/lead-form/lead-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./offers-public-page.module.css";

/** T14-5 القسم 8.6: الباقات، 5 أقسام بدل 13. */

const packagesFaq = getFaqByGroup("packages");

const comparisonTable = {
  columns: brandPackages.map((entry) => entry.name),
  rows: brandPackagesComparison.map((row) => ({
    label: row.item,
    values: [row.PK1, row.PK2, row.PK3].map((has) => (has ? "فيه" : "مش فيه")),
  })),
};

export function OffersPublicPage() {
  const [compareOpen, setCompareOpen] = useState(false);
  const compareId = useId();

  return (
    <>
      <SiteHeader page="offers" />
      <main id="main">
        {/* ——— 1 العنوان، L2، من غير حركة ——— */}
        <L2CompactPageHeader id="top" lead={offersHero.lead} title={offersHero.title} tone="panel" />

        {/* ——— 2 باقات التأسيس، L6 ثم L7، M1 و M14 في الموبايل ——— */}
        <L6PricingCards
          actions={
            <button
              aria-controls={compareId}
              aria-expanded={compareOpen}
              className={getBrandActionButtonClassName({ variant: "secondary" })}
              onClick={() => setCompareOpen((open) => !open)}
              type="button"
            >
              <BrandActionButtonContent>{offersBrand.compareAction}</BrandActionButtonContent>
            </button>
          }
          id="brand"
          title={offersBrand.title}
          tone="light"
        >
          {brandPackages.map((entry, index) => (
            <Motion
              className={[styles.tier, entry.featured ? featuredTierClassName : ""].join(" ").trim()}
              code="M1"
              index={index}
              key={entry.id}
            >
              <h3>{entry.name}</h3>
              <p className={styles.tierPromise}>{entry.promise}</p>
              <p className={styles.tierAudience}>{entry.audience}</p>
              <ul className={styles.tierList}>
                {entry.highlights.map((line) => (
                  <li key={line}>
                    <Check aria-hidden="true" focusable="false" size={14} strokeWidth={1.7} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                className={getBrandActionButtonClassName({ variant: entry.featured ? "primary" : "secondary" })}
                /* القسم 11: view_package، ومعاه كود الباقة بس. */
                data-sweed-event="view_package"
                data-sweed-event-item={entry.id}
                href={`/contact?package=${entry.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>اطلب الباقة</BrandActionButtonContent>
              </Link>
            </Motion>
          ))}
        </L6PricingCards>

        <div hidden={!compareOpen} id={compareId}>
          <L7ComparisonTable
            caption={offersBrand.compareTitle}
            hideTitle
            table={comparisonTable}
            title={offersBrand.compareTitle}
            tone="panel"
          />
        </div>

        <p className={styles.notes}>
          {brandPackagesNotes.sameTeam} {brandPackagesNotes.duration} {brandPackagesNotes.excluded}
        </p>

        {/* ——— 3 التسويق الشهري، L4، M1 ——— */}
        <L4EqualCardGrid id="monthly" title={offersMonthly.title} tone="light">
          {monthlyPackages.map((entry, index) => (
            <Motion
              className={[styles.tier, entry.featured ? featuredTierClassName : ""].join(" ").trim()}
              code="M1"
              index={index}
              key={entry.id}
            >
              <h3>{entry.name}</h3>
              <p className={styles.tierPromise}>{entry.promise}</p>
              <p className={styles.tierAudience}>{entry.audience}</p>
              <ul className={styles.tierList}>
                {entry.monthly.map((line) => (
                  <li key={line}>
                    <Check aria-hidden="true" focusable="false" size={14} strokeWidth={1.7} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.tierNote}>{entry.excluded}</p>
              <p className={styles.tierNote}>{entry.duration}</p>
              <Link
                className={getBrandActionButtonClassName({ variant: entry.featured ? "primary" : "secondary" })}
                /* القسم 11: view_package، ومعاه كود الباقة بس. */
                data-sweed-event="view_package"
                data-sweed-event-item={entry.id}
                href={`/contact?package=${entry.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>اطلب الباقة</BrandActionButtonContent>
              </Link>
            </Motion>
          ))}
        </L4EqualCardGrid>

        {/* ——— 4 الأسئلة، L8، M6 ——— */}
        <L8AccordionFaq id="faq" title={offersFaq.title} tone="panel">
          <Accordion
            items={packagesFaq.map((item) => ({
              id: item.question,
              title: item.question,
              body: <p>{item.answer}</p>,
            }))}
            label={offersFaq.title}
          />
          <div className={styles.enterprise}>
            <p>{offersFaq.enterpriseLine}</p>
            <Link
              className={getBrandActionButtonClassName({ variant: "secondary" })}
              href={offersFaq.enterpriseHref}
              prefetch={false}
            >
              <BrandActionButtonContent>{offersFaq.enterpriseAction}</BrandActionButtonContent>
            </Link>
          </div>
        </L8AccordionFaq>

        {/* ——— 5 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="offers" source="offers-final" />}
          id="contact"
          lead={offersForm.lead}
          title={offersForm.title}
          tone="lilac"
        />
      </main>
      <SiteFooter />
    </>
  );
}
