"use client";

import { homepageContent } from "@/content/homepage";
import { LeadForm } from "@/features/lead-form";
import { useHomeConversion } from "./home-conversion-context";
import styles from "./home-contact-section.module.css";

/**
 * §6: السيكشن ده بقى بيركب الفورم الموحد. اختيار الزائر في الصفحة
 * (المشكلة أو العرض) بيتبعت مع الطلب عشان نبدأ من نفس السياق.
 */
export function HomeContactSection() {
  const { selection } = useHomeConversion();

  const presetExtras: Record<string, string> = {};
  if (selection.problem) presetExtras.selectedProblem = selection.problem;
  if (selection.service) presetExtras.selectedService = selection.service;
  if (selection.offer) presetExtras.selectedOffer = selection.offer;

  return (
    <section className={styles.section} id="contact" aria-labelledby="home-contact-title">
      <div className={styles.container}>
        <div className={styles.copyColumn}>
          <p className={styles.eyebrow}>تواصل معنا</p>
          <h2 id="home-contact-title">{homepageContent.contact.title}</h2>
          <div className={styles.contactIntro}>
            {homepageContent.contact.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          {selection.problem || selection.offer ? (
            <div className={styles.contextSummary} data-testid="home-contact-context-summary">
              <span>هنكمل معاك من حيث بدأت:</span>
              <strong>{selection.offer || selection.problem}</strong>
            </div>
          ) : null}
        </div>

        <div className={styles.formColumn}>
          <LeadForm
            page="/"
            presetExtras={presetExtras}
            serviceId={selection.service ?? undefined}
            source={selection.source ?? "homepage-contact"}
          />
        </div>
      </div>
    </section>
  );
}
