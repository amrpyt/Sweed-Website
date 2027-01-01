import { identity } from "@content/pages/service-identity";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { IdentityBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { RuleSection } from "./rule";

export function IdentityPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={identity.hero} />
      <PainSection c={identity.pain} />
      <AllSection c={identity.all} />
      <CoreSection c={identity.core} />
      <BandSection c={identity.band} />
      <RuleSection c={identity.rule} />
      <WorkSection c={identity.work} layout="fan" />
      <TeamSection c={identity.team} />
      <FaqSection c={identity.faq} />
      <EndSection c={identity.end} />
      <IdentityBehaviors />
    </main>
  );
}
