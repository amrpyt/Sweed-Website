"use client";

import { useState } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Motion } from "@/components/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { L2CompactPageHeader, L8AccordionFaq } from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { faqGroupLabels, faqItems, type FaqGroupId } from "@/content/faq";
import { faqHero, faqPage } from "@/content/faq-page";
import { faqPageSchema } from "@/lib/structured-data";
import styles from "./faq-public-page.module.css";

/** T14-5 القسم 8.11: الأسئلة الشائعة. L2 وبعده L8، والمجموعات بتبويب M14. */

const groups = Object.keys(faqGroupLabels) as FaqGroupId[];

export function FaqPublicPage() {
  const [active, setActive] = useState<FaqGroupId>(groups[0]!);
  const visible = faqItems.filter((item) => item.group === active);

  return (
    <>
      <JsonLd data={faqPageSchema(faqItems)} />
      <SiteHeader page="faq" />
      <main id="main">
        {/* ——— 1 العنوان، L2، من غير حركة ——— */}
        <L2CompactPageHeader id="top" lead={faqHero.lead} title={faqHero.title} tone="panel" />

        {/* ——— 2 الأسئلة، L8، والمجموعات M14 والفتح M6 ——— */}
        <L8AccordionFaq hideTitle id="faq" title={faqHero.title} tone="light">
          <Motion className={styles.tabs} code="M14">
            <div aria-label={faqPage.tabsLabel} className={styles.tabList} role="tablist">
              {groups.map((group) => (
                <button
                  aria-controls={`faq-panel-${group}`}
                  aria-selected={group === active}
                  className={styles.tab}
                  data-motion-pill={group === active ? "true" : undefined}
                  id={`faq-tab-${group}`}
                  key={group}
                  onClick={() => setActive(group)}
                  role="tab"
                  type="button"
                >
                  {faqGroupLabels[group]}
                </button>
              ))}
            </div>
          </Motion>

          <div
            aria-labelledby={`faq-tab-${active}`}
            id={`faq-panel-${active}`}
            role="tabpanel"
            tabIndex={-1}
          >
            <Accordion
              items={visible.map((item) => ({
                id: item.question,
                title: item.question,
                body: <p>{item.answer}</p>,
              }))}
              key={active}
              label={faqGroupLabels[active]}
            />
          </div>
        </L8AccordionFaq>
      </main>
      <SiteFooter />
    </>
  );
}
