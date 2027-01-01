import { softwareDevelopment } from "@content/pages/service-software-development";
import { AllSection } from "@/features/site/pages/service/all";
import { BandSection } from "@/features/site/pages/service/band";
import { TeamSection } from "@/features/site/pages/service/team";
import { WorkSection } from "@/features/site/pages/service/work";
import { FaqSection } from "@/features/site/pages/service/faq";
import { EndSection } from "@/features/site/pages/service/end";
import { SoftwareDevelopmentBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { PainSection } from "./pain";
import { FlowSection } from "./flow";
import { CoreSection } from "./core";
import { ChatSection } from "./chat";

export function SoftwareDevelopmentPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={softwareDevelopment.hero} />
      <PainSection c={softwareDevelopment.pain} />
      <FlowSection c={softwareDevelopment.flow} />
      <AllSection c={softwareDevelopment.all} />
      <CoreSection c={softwareDevelopment.core} />
      <BandSection c={softwareDevelopment.band} />
      <ChatSection c={softwareDevelopment.chat} />
      <TeamSection c={softwareDevelopment.team} />
      <WorkSection c={softwareDevelopment.work} layout="fan" />
      <FaqSection c={softwareDevelopment.faq} />
      <EndSection c={softwareDevelopment.end} />
      <SoftwareDevelopmentBehaviors />
    </main>
  );
}
