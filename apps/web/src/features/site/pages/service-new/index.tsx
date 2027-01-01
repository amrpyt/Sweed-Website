import { bookingLink, type NewService } from "@content/new-services";
import { newServiceText as text } from "@content/pages/new-service";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { EndSection } from "@/features/site/pages/service/end";
import { FaqSection } from "@/features/site/pages/service/faq";
import { PlainHero } from "@/features/site/pages/service/plain-hero";
import { Problems } from "@/features/site/pages/service/problems";
import { StepsSection } from "@/features/site/pages/service/steps";
import { TeamSection } from "@/features/site/pages/service/team";
import { PlainTop } from "@/features/site/pages/service/title";
import { WorkSection } from "@/features/site/pages/service/work";
import { EnterpriseBehaviors } from "@/features/site/pages/enterprise/behaviors";

/** صفحة خدمة اتضافت من اللوحة، من نفس سكاشن صفحات الخدمات. السكشن الفاضي ما بيظهرش. */
export function NewServicePage({ service }: { service: NewService }) {
  const { all, band, work, team, steps, faq, end } = service.sections;
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PlainHero image={{ file: service.image, alt: "" }}>
        <PlainTop
          name={service.name}
          parent={{ href: "/services", label: text.parent }}
          title={service.title}
          text={service.text}
          links={[
            { href: bookingLink(service.slug), label: text.book },
            ...(all ? [{ href: "#x-all", label: text.seeAll }] : []),
          ]}
        />
        {service.problems.length ? (
          <div className="xh-a">
            <Problems title={text.problems} points={service.problems} />
          </div>
        ) : null}
      </PlainHero>
      {all ? <AllSection c={all} /> : null}
      {band ? <BandSection c={band} /> : null}
      {work ? <WorkSection c={work} layout="tilt" /> : null}
      {team ? <TeamSection c={team} /> : null}
      {steps ? <StepsSection c={steps} steps={steps.items} /> : null}
      {faq ? <FaqSection c={faq} /> : null}
      <EndSection c={end} />
      <EnterpriseBehaviors />
    </main>
  );
}
