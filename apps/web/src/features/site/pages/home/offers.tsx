import { type CSSProperties } from "react";
import type { HomeContent } from "@content/pages/home";
import { ActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { SwipeCue } from "@/features/site/cue";

const blocksLook = [
  {
    featured: "false",
    icon: "idea",
  },
  {
    featured: "true",
    icon: "growth",
  },
  {
    featured: "false",
    icon: "summit",
  },
];

export function OffersSection({ c }: { c: HomeContent["offers"] }) {
  return (
    <section
      className="home-offers-section__section"
      id="offers"
      aria-labelledby="home-offers-title"
    >
      <div className="home-offers-section__container">
        <div className="home-offers-section__headingLayout">
          <div>
            <p className="home-offers-section__eyebrow">{c.eyebrow}</p>
            <h2 id="home-offers-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
          </div>
          <p>{c.text}</p>
        </div>
        <div className="home-offers-section__offersGrid">
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div
                key={i}
                className="reveal__reveal reveal__soft home-offers-section__offerReveal"
                data-motion-visible="false"
                style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
              >
                <article
                  className="home-offers-section__offerCard"
                  data-featured={look.featured}
                  data-selected="false"
                  data-testid="home-offer-card"
                >
                  {item.featuredBadge ? (
                    <span className="home-offers-section__featuredBadge">
                      {item.featuredBadge}
                    </span>
                  ) : null}
                  <div className="home-offers-section__offerHeader">
                    <span
                      className="home-offers-section__offerIcon"
                      aria-hidden="true"
                    >
                      <Icon name={look.icon} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                  <p className="home-offers-section__summary">{item.summary}</p>
                  <ul className="home-offers-section__items">
                    {item.items.map((sub, j) => (
                      <li key={j}>
                        <i className="fas fa-check" aria-hidden="true" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="brand-action-button__actionButton brand-action-button__primary brand-action-button__compact home-offers-section__offerAction"
                    type="button"
                    aria-pressed="false"
                  >
                    <ActionParts>{c.label}</ActionParts>
                  </button>
                </article>
              </div>
            );
          })}
        </div>
        <SwipeCue total={c.blocks.length} until={991} />
        <div className="home-offers-section__allOffersLink">
          <p>{c.text2}</p>
        </div>
        <div className="home-offers-section__bottomActions">
          {c.links.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className={
                i === 0
                  ? "brand-action-button__actionButton brand-action-button__secondary brand-action-button__compact home-offers-section__allOffersPageLink"
                  : "brand-action-button__actionButton brand-action-button__primary brand-action-button__compact home-offers-section__customPackageLink"
              }
            >
              <ActionParts>{item.label}</ActionParts>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
