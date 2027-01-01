import type { HomeContent } from "@content/pages/home";
import { SocialLinks } from "@/features/site/social-links";
import { ActionParts } from "@/features/site/action-parts";

export function ContactSection({ c }: { c: HomeContent["contact"] }) {
  return (
    <section
      className="home-contact-section__section"
      id="contact"
      aria-labelledby="home-contact-title"
    >
      <div className="home-contact-section__container">
        <div className="home-contact-section__copyColumn">
          <p className="home-contact-section__eyebrow">{c.eyebrow}</p>
          <h2 id="home-contact-title" data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <div className="home-contact-section__contactIntro">
            <p>{c.text}</p>
            <div className="cgo">
              <a
                className="brand-action-button__actionButton brand-action-button__primary brand-action-button__hero"
                href="/contact"
              >
                <ActionParts>{c.label}</ActionParts>
              </a>
            </div>
            <SocialLinks className="soc-contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
