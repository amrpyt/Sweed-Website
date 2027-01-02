import { advertising } from "@content/pages/service-advertising";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { AdvertisingBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { CheckSection } from "./check";

export function AdvertisingPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={advertising.hero} />
      <PainSection c={advertising.pain} />
      <AllSection c={advertising.all} />
      <CoreSection c={advertising.core} />
      <BandSection c={advertising.band} />
      <CheckSection c={advertising.check} />
      <WorkSection c={advertising.work} layout="tilt" />
      <TeamSection c={advertising.team} />
      <FaqSection c={advertising.faq} />
      <EndSection c={advertising.end} />
      <AdvertisingBehaviors />
    </main>
  );
}
