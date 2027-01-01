import { consulting } from "@content/pages/service-consulting";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { ConsultingBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { OneSection } from "./one";
import { YearSection } from "./year";

export function ConsultingPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={consulting.hero} />
      <PainSection c={consulting.pain} />
      <AllSection c={consulting.all} />
      <CoreSection c={consulting.core} />
      <BandSection c={consulting.band} />
      <OneSection c={consulting.one} />
      <YearSection c={consulting.year} />
      <WorkSection c={consulting.work} layout="tilt" />
      <TeamSection c={consulting.team} />
      <FaqSection c={consulting.faq} />
      <EndSection c={consulting.end} />
      <ConsultingBehaviors />
    </main>
  );
}
