import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { L4EqualCardGrid, L5NumberedTimeline, L8AccordionFaq, L9SplitForm } from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { Motion } from "@/components/motion";
import { getSessionOfferText } from "@/content/company";
import { diagnosisFaq, diagnosisForm, diagnosisHero, diagnosisOutcome, diagnosisProcess } from "@/content/diagnosis-page";
import { getFaqByGroup } from "@/content/faq";
import { SlotPicker } from "@/features/booking";
import { LeadForm } from "@/features/lead-form/lead-form";
import { isBookingLive } from "@/lib/booking-flag";
import styles from "./diagnosis-public-page.module.css";

/** T14-5 القسم 8.10: جلسة التشخيص، صفحة جديدة بـ 4 أقسام. */

const sessionFaq = getFaqByGroup("session");

export function DiagnosisPublicPage() {
  const offer = getSessionOfferText();
  const bookingLive = isBookingLive();

  return (
    <>
      <SiteHeader page="diagnosis" />
      <main id="main">
        {/* ——— 1 أول الصفحة والفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={
            <LeadForm
              extraFields={[
                {
                  key: "place",
                  label: diagnosisForm.placeLabel,
                  options: [...diagnosisForm.placeOptions],
                },
                /* N4: الباب مقفول، فخانة نص بس. أول ما
                   NEXT_PUBLIC_BOOKING_LIVE يبقى true، SlotPicker بياخد
                   مكانها بمواعيد فاضية حقيقية. */
                ...(bookingLive
                  ? []
                  : [{ key: "slot", label: diagnosisForm.timeLabel, hint: diagnosisForm.timeHint }]),
              ]}
              extraAfterFields={
                bookingLive ? <SlotPicker hint={diagnosisForm.timeHint} label={diagnosisForm.timeLabel} /> : null
              }
              note={diagnosisForm.note}
              page="diagnosis"
              source="diagnosis-main"
            />
          }
          headingLevel="h1"
          id="top"
          lead={diagnosisHero.lead}
          title={diagnosisHero.title}
          tone="lilac"
        >
          {offer ? <p className={styles.offer}>{offer}</p> : null}
        </L9SplitForm>

        {/* ——— 2 هتطلع بإيه، L4، M1 و M5 ——— */}
        <L4EqualCardGrid
          highlight={diagnosisOutcome.highlight}
          id="outcome"
          title={diagnosisOutcome.title}
          tone="panel"
        >
          {diagnosisOutcome.points.map((point, index) => (
            <Motion className={styles.card} code="M1" index={index} key={point}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{point}</h3>
            </Motion>
          ))}
        </L4EqualCardGrid>

        {/* ——— 3 الجلسة بتمشي إزاي، L5، M4 ——— */}
        <L5NumberedTimeline
          id="process"
          steps={diagnosisProcess.steps.map((step, index) => ({ id: `dg-step-${index + 1}`, title: step }))}
          title={diagnosisProcess.title}
          tone="light"
        />

        {/* ——— 4 الأسئلة، L8، M6 ——— */}
        <L8AccordionFaq id="faq" title={diagnosisFaq.title} tone="panel">
          <Accordion
            items={sessionFaq.map((item) => ({
              id: item.question,
              title: item.question,
              body: <p>{item.answer}</p>,
            }))}
            label={diagnosisFaq.title}
          />
        </L8AccordionFaq>
      </main>
      <SiteFooter />
    </>
  );
}
