import { media } from "@content/pages/service-media";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { MediaBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { GradeSection } from "./grade";

export function MediaPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={media.hero} />
      <PainSection c={media.pain} />
      <AllSection c={media.all} />
      <CoreSection c={media.core} />
      <BandSection c={media.band} />
      <GradeSection c={media.grade} />
      <WorkSection c={media.work} layout="film" />
      <TeamSection c={media.team} />
      <FaqSection c={media.faq} />
      <EndSection c={media.end} />
      <MediaBehaviors />
    </main>
  );
}
