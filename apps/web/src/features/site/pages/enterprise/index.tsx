import { type CSSProperties } from "react";
import { faq } from "@content/faq";
import { enterprise } from "@content/pages/enterprise";
import { AllSection } from "@/features/site/pages/service/all";
import { EndSection } from "@/features/site/pages/service/end";
import { FaqSection } from "@/features/site/pages/service/faq";
import { PlainHero } from "@/features/site/pages/service/plain-hero";
import { PlainTop, SectionTitle } from "@/features/site/pages/service/title";
import { EnterpriseBehaviors } from "./behaviors";

const { problem, steps } = enterprise;

export function EnterprisePage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PlainHero image={enterprise.image}>
        <PlainTop
          {...enterprise}
          links={[
            { href: "/contact?source=enterprise", label: enterprise.action },
            { href: "#x-all", label: enterprise.more },
          ]}
        />
        <div className="xh-a">
          <div className="bz-h" data-m="0">
            <div className="bz-ph">
              <header>
                <small>{problem.title}</small>
              </header>
              <ul>
                {problem.points.map((point, i) => (
                  <li key={point} style={{ "--i": `${i}` } as CSSProperties}>
                    <b>{point}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PlainHero>
      <AllSection c={enterprise.all} />
      <section className="xw xw-l" id="x-steps">
        <SectionTitle c={steps} />
        <div className="container">
          <ol className="xw-s">
            {steps.items.map((step, i) => (
              <li key={step}>
                <i>{i + 1}</i>
                <b>{step}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FaqSection c={{ ...enterprise.faq, entries: faq.work.entries }} />
      <EndSection c={enterprise.end} />
      <EnterpriseBehaviors />
    </main>
  );
}
