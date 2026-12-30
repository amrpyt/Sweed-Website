import { getSessionOfferText } from "@/content/company";
import { diagnosisPage } from "@/content/diagnosis";
import { faqGroupLabels, getFaqByGroup } from "@/content/faq";
import { LeadForm } from "@/features/lead-form";
import { PublicPageShell } from "@/features/public-site/pages/public-page-shell";
import styles from "./diagnosis-page.module.css";

/**
 * §8.10: /diagnosis. القسم الأول هو الفورم الموحد وزياداته الاختيارية،
 * وبعده هتطلع بإيه، والجلسة بتمشي إزاي، وأسئلة مجموعة الجلسة.
 */
export function DiagnosisPage() {
  const sessionOffer = getSessionOfferText();
  const sessionFaq = getFaqByGroup("session");

  return (
    <PublicPageShell page="diagnosis" sectionIds={["diagnosis-form", "diagnosis-outcome", "diagnosis-flow", "diagnosis-faq"]}>
      <main className={styles.page} id="main-content">
        <section className={styles.hero} id="diagnosis-form">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1>{diagnosisPage.hero.title}</h1>
              <p>{diagnosisPage.hero.lead}</p>
              {sessionOffer ? <p className={styles.offer}>{sessionOffer}</p> : null}
            </div>

            <div className={styles.formCard}>
              <LeadForm
                extraFields={[
                  { key: "place", label: diagnosisPage.form.placeLabel, options: diagnosisPage.form.placeOptions },
                  { key: "preferredTime", label: diagnosisPage.form.timeLabel, hint: diagnosisPage.form.timeHint },
                ]}
                note={sessionOffer}
                page="/diagnosis"
                serviceId="SV01"
                source="diagnosis-hero"
              />
            </div>
          </div>
        </section>

        <section className={styles.block} id="diagnosis-outcome">
          <div className={styles.blockInner}>
            <h2>{diagnosisPage.outcome.title}</h2>
            <ul className={styles.points}>
              {diagnosisPage.outcome.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.flow} id="diagnosis-flow">
          <div className={styles.blockInner}>
            <h2>{diagnosisPage.flow.title}</h2>
            <ol className={styles.steps}>
              {diagnosisPage.flow.steps.map((step, index) => (
                <li key={step}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.block} id="diagnosis-faq">
          <div className={styles.blockInner}>
            <h2>{diagnosisPage.faq.title}</h2>
            <p className={styles.faqGroup}>{faqGroupLabels.session}</p>
            <dl className={styles.faqList}>
              {sessionFaq.map((item) => (
                <div key={item.question}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </PublicPageShell>
  );
}
