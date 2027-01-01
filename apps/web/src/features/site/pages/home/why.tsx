import { type CSSProperties } from "react";
import type { HomeContent } from "@content/pages/home";
import { Icon } from "@/features/site/icon";

const blocksLook = [
  {
    icon: "target",
  },
  {
    icon: "team",
  },
  {
    icon: "report",
  },
  {
    icon: "consultant",
  },
  {
    icon: "calendar",
  },
  {
    icon: "compassRose",
  },
];

export function WhySection({ c }: { c: HomeContent["why"] }) {
  return (
    <section
      className="home-why-metrics-section__section"
      id="sweed-why"
      aria-labelledby="home-why-title"
    >
      <div className="home-why-metrics-section__container">
        <div className="home-why-metrics-section__headingLayout">
          <p className="home-offers-section__eyebrow">{c.eyebrow}</p>
          <div>
            <h2 id="home-why-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
          </div>
          <p className="home-why-metrics-section__intro">{c.intro}</p>
        </div>
        <div className="home-why-metrics-section__pointsGrid">
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div
                key={i}
                className="reveal__reveal reveal__soft home-why-metrics-section__point"
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              >
                <span className="home-why-metrics-section__pointIcon">
                  <Icon name={look.icon} />
                </span>
                <div>
                  <strong>{item.strong}</strong>
                  <small>{item.small}</small>
                </div>
              </div>
            );
          })}
        </div>
        <div
          className="home-why-metrics-section__metricsBar"
          aria-label={c.ariaLabel}
        />
      </div>
    </section>
  );
}
