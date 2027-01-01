import { about } from "@content/pages/about";
import { AboutBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { StorySection } from "./story";
import { FounderSection } from "./founder";
import { PromiseSection } from "./promise";
import { ValuesSection } from "./values";
import { PledgeSection } from "./pledge";
import { MethodSection } from "./method";
import { NumbersSection } from "./numbers";
import { PartnersSection } from "./partners";
import { TeamSection } from "./team";
import { WhySection } from "./why";
import { ReviewsSection } from "./reviews";
import { CtaSection } from "./cta";

export function AboutPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={about.hero} />
      <StorySection c={about.story} />
      <FounderSection c={about.founder} />
      <PromiseSection c={about.promise} />
      <ValuesSection c={about.values} />
      <PledgeSection c={about.pledge} />
      <MethodSection c={about.method} />
      <NumbersSection />
      <PartnersSection c={about.partners} />
      <TeamSection c={about.team} />
      <WhySection c={about.why} />
      <ReviewsSection c={about.reviews} />
      <CtaSection c={about.cta} />
      <AboutBehaviors />
    </main>
  );
}
