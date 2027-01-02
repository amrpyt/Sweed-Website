import { newServices } from "@content/new-services";
import { services } from "@content/pages/services";
import { ServicesBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { NavSection } from "./nav";
import { LegendSection } from "./legend";
import { HowSection } from "./how";
import { ListSection } from "./list";
import { GallerySection } from "./gallery";
import { SituationsSection } from "./situations";
import { PromiseSection } from "./promise";
import { TrustedSection } from "./trusted";
import { CtaSection } from "./cta";

export function ServicesPage() {
  const added = newServices();
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={services.hero} />
      <NavSection c={services.nav} added={added} />
      <LegendSection c={services.legend} />
      <HowSection c={services.how} />
      <ListSection c={services.list} added={added} />
      <GallerySection c={services.gallery} />
      <SituationsSection c={services.situations} />
      <PromiseSection c={services.promise} />
      <TrustedSection c={services.trusted} />
      <CtaSection c={services.cta} />
      <ServicesBehaviors />
    </main>
  );
}
