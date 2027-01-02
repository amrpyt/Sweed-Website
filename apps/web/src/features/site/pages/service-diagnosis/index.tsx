import { diagnosis } from "@content/pages/service-diagnosis";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { TeamSection } from "@/features/site/pages/service/team";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { DiagnosisBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { CoreSection } from "./core";
import { SheetSection } from "./sheet";
import { WhereSection } from "./where";

export function DiagnosisPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={diagnosis.hero} />
      <PainSection c={diagnosis.pain} />
      <AllSection c={diagnosis.all} look="xa-3" />
      <CoreSection c={diagnosis.core} />
      <BandSection c={diagnosis.band} />
      <SheetSection c={diagnosis.sheet} />
      <WhereSection c={diagnosis.where} />
      <TeamSection c={diagnosis.team} />
      <FaqSection c={diagnosis.faq} />
      <EndSection c={diagnosis.end} />
      <DiagnosisBehaviors />
    </main>
  );
}
