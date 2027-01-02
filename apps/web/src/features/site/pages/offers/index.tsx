import { HeroBackground } from "@/features/site/hero-background";
import { offers } from "@content/pages/offers";
import { OffersBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { QuizSection } from "./quiz";
import { PackagesSection } from "./packages";
import { CompareSection } from "./compare";
import { ServiceSection } from "./service";
import { LiveSection } from "./live";
import { FaqSection } from "./faq";
import { CtaSection } from "./cta";

export function OffersPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroBackground name="offers-01" />
      <HeroSection c={offers.hero} />
      <QuizSection c={offers.quiz} />
      <PackagesSection c={offers.packages} />
      <CompareSection c={offers.compare} />
      <ServiceSection c={offers.service} />
      <LiveSection c={offers.live} />
      <FaqSection c={offers.faq} />
      <CtaSection c={offers.cta} />
      <OffersBehaviors />
    </main>
  );
}
