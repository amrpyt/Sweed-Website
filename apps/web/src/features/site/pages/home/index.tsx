import { home } from "@content/pages/home";
import { AboutSection } from "./about";
import { ArticlesSection } from "./articles";
import { HomeBehaviors } from "./behaviors";
import { ClientsSection } from "./clients";
import { ContactSection } from "./contact";
import { FaqSection } from "./faq";
import { HeroSection } from "./hero";
import { OffersSection } from "./offers";
import { PortfolioSection } from "./portfolio";
import { ProblemsSection } from "./problems";
import { ReviewsSection } from "./reviews";
import { ServicesSection } from "./services";
import { WhySection } from "./why";

export function HomePage() {
  return (
    <main className="home-public-page__homepage">
      <HeroSection c={home.hero} />
      <ProblemsSection c={home.problems} />
      <AboutSection c={home.about} />
      <ClientsSection c={home.clients} />
      <ServicesSection c={home.services} />
      <WhySection c={home.why} />
      <PortfolioSection c={home.portfolio} />
      <ReviewsSection c={home.reviews} />
      <OffersSection c={home.offers} />
      <ArticlesSection c={home.articles} />
      <FaqSection c={home.faq} />
      <ContactSection c={home.contact} />
      <HomeBehaviors />
    </main>
  );
}
