import Link from "next/link";
import {
  L1ColorBlockSplitHero,
  L3BentoGrid,
  L5NumberedTimeline,
  L8AccordionFaq,
  L9SplitForm,
  L16ChecklistSplit,
} from "@/components/sections";
import { Accordion } from "@/components/ui/accordion";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { brandPackages, getServiceById } from "@/content/catalog";
import {
  enterpriseDeliverables,
  enterpriseFaq,
  enterpriseForm,
  enterpriseHero,
  enterpriseProblem,
  enterpriseProcess,
} from "@/content/enterprise-page";
import { getFaqByGroup } from "@/content/faq";
import { LeadForm } from "@/features/lead-form/lead-form";

/** T14-5 القسم 8.12: الشركات الكبيرة، صفحة جديدة بـ 6 أقسام. */

const workFaq = getFaqByGroup("work");

/* التلات بنود من القسم 5: الباقة الشاملة، وخدمتين. */
const shamela = brandPackages.find((entry) => entry.id === "PK3");
const inside = getServiceById("SV10");
const signage = getServiceById("SV12");

const cells = [
  shamela
    ? { id: "PK3", title: shamela.name, body: shamela.promise, href: "/offers#brand", surface: "#ddd3ef" }
    : null,
  inside
    ? { id: "SV10", title: inside.name, body: inside.problem, href: "/services#svc-SV10", surface: "#ffd9d3" }
    : null,
  signage
    ? {
        id: "SV12",
        title: signage.name,
        body: signage.problem,
        href: "/services/advertising",
        surface: "#fff0ec",
      }
    : null,
].filter((cell) => cell !== null);

export function EnterprisePublicPage() {
  return (
    <>
      <SiteHeader page="offers" />
      <main id="main">
        {/* ——— 1 أول الصفحة، L1، M2 و M3 ——— */}
        <L1ColorBlockSplitHero
          actions={
            <Link
              className={getBrandActionButtonClassName({ variant: "primary" })}
              /* القسم 11: طلب عرض للشركات الكبيرة. */
              data-sweed-event="quote_request"
              data-sweed-event-item="enterprise"
              href="#contact"
            >
              <BrandActionButtonContent>{enterpriseHero.action}</BrandActionButtonContent>
            </Link>
          }
          blockSurface={enterpriseHero.blockSurface}
          blockTone="lilac"
          eyebrow={enterpriseHero.eyebrow}
          id="top"
          lead={enterpriseHero.lead}
          title={enterpriseHero.title}
        />

        {/* ——— 2 المشكلة، L16، M5 ——— */}
        <L16ChecklistSplit
          highlight={enterpriseProblem.highlight}
          id="problem"
          items={[...enterpriseProblem.points]}
          title={enterpriseProblem.title}
          tone="panel"
        />

        {/* ——— 3 هتستلم إيه، L3، M1 ——— */}
        <L3BentoGrid cells={cells} id="deliverables" title={enterpriseDeliverables.title} tone="light" />

        {/* ——— 4 إزاي بنشتغل، L5، M4 ——— */}
        <L5NumberedTimeline
          id="process"
          steps={enterpriseProcess.steps.map((step, index) => ({ id: `ent-step-${index + 1}`, title: step }))}
          title={enterpriseProcess.title}
          tone="panel"
        />

        {/* ——— 5 الأسئلة، L8، M6 ——— */}
        <L8AccordionFaq id="faq" title={enterpriseFaq.title} tone="light">
          <Accordion
            items={workFaq.map((item) => ({
              id: item.question,
              title: item.question,
              body: <p>{item.answer}</p>,
            }))}
            label={enterpriseFaq.title}
          />
        </L8AccordionFaq>

        {/* ——— 6 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={
            <LeadForm
              extraFields={[
                {
                  key: "branches",
                  label: enterpriseForm.branchesLabel,
                  hint: enterpriseForm.branchesHint,
                },
              ]}
              page="enterprise"
              source="enterprise-final"
              submitLabel={enterpriseHero.action}
            />
          }
          id="contact"
          lead={enterpriseForm.lead}
          title={enterpriseForm.title}
          tone="lilac"
        />
      </main>
      <SiteFooter />
    </>
  );
}
