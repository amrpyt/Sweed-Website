import { branding } from "@content/pages/service-branding";
import { BandSection } from "@/features/site/pages/service/band";
import { WorkSection } from "@/features/site/pages/service/work";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { BrandingBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { PacksSection } from "./packs";

export function BrandingPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={branding.hero} />
      <PainSection c={branding.pain} />
      <CoreSection c={branding.core} />
      <BandSection c={branding.band} />
      <PacksSection c={branding.packs} />
      <WorkSection c={branding.work} layout="fan" />
      <TeamSection c={branding.team} />
      <FaqSection c={branding.faq} />
      <EndSection c={branding.end} />
      <BrandingBehaviors />
    </main>
  );
}
