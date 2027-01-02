import { digitalMarketing } from "@content/pages/service-digital-marketing";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { DigitalMarketingBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { DeepSection } from "./deep";
import { OneSection } from "./one";

export function DigitalMarketingPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={digitalMarketing.hero} />
      <PainSection c={digitalMarketing.pain} />
      <AllSection c={digitalMarketing.all} look="n5w" />
      <CoreSection c={digitalMarketing.core} />
      <BandSection c={digitalMarketing.band} />
      <DeepSection c={digitalMarketing.deep} />
      <OneSection c={digitalMarketing.one} />
      <WorkSection c={digitalMarketing.work} layout="strip" />
      <TeamSection c={digitalMarketing.team} />
      <FaqSection c={digitalMarketing.faq} />
      <EndSection c={digitalMarketing.end} />
      <DigitalMarketingBehaviors />
    </main>
  );
}
