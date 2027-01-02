import { faq } from "@content/faq";
import { enterprise } from "@content/pages/enterprise";
import { AllSection } from "@/features/site/pages/service/all";
import { EndSection } from "@/features/site/pages/service/end";
import { FaqSection } from "@/features/site/pages/service/faq";
import { PlainHero } from "@/features/site/pages/service/plain-hero";
import { Problems } from "@/features/site/pages/service/problems";
import { StepsSection } from "@/features/site/pages/service/steps";
import { PlainTop } from "@/features/site/pages/service/title";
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
          <Problems title={problem.title} points={problem.points} />
        </div>
      </PlainHero>
      <AllSection c={enterprise.all} />
      <StepsSection
        c={steps}
        steps={steps.items.map((strong) => ({ strong }))}
      />
      <FaqSection c={{ ...enterprise.faq, entries: faq.work.entries }} />
      <EndSection c={enterprise.end} />
      <EnterpriseBehaviors />
    </main>
  );
}
