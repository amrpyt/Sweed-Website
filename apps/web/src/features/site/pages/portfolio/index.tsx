import { HeroBackground } from "@/features/site/hero-background";
import { portfolio } from "@content/pages/portfolio";
import { PortfolioBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { FootnoteSection } from "./footnote";
import { FiltersSection } from "./filters";
import { ConsultingSection } from "./consulting";
import { FoundationSection } from "./foundation";
import { BrandingSection } from "./branding";
import { MarketingSection } from "./marketing";
import { MediaSection } from "./media";
import { AdvertisingSection } from "./advertising";
import { WebSection } from "./web";
import { SectorsSection } from "./sectors";
import { ContactSection } from "./contact";

export function PortfolioPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroBackground name="portfolio-02" />
      <HeroSection c={portfolio.hero} />
      <FootnoteSection c={portfolio.footnote} />
      <FiltersSection c={portfolio.filters} />
      <ConsultingSection c={portfolio.consulting} />
      <FoundationSection c={portfolio.foundation} />
      <BrandingSection c={portfolio.branding} />
      <MarketingSection c={portfolio.marketing} />
      <MediaSection c={portfolio.media} />
      <AdvertisingSection c={portfolio.advertising} />
      <WebSection c={portfolio.web} />
      <SectorsSection c={portfolio.sectors} />
      <ContactSection c={portfolio.contact} />
      <PortfolioBehaviors />
    </main>
  );
}
