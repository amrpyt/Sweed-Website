import type { HomeContent } from "@content/pages/home";
import { RouteStar, ServicesRoute } from "@/features/site/art";
import { ActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { pad2 } from "@/features/site/format";
import { Cue, SwipeCue } from "@/features/site/cue";

const itemsLook = [
  {
    sv: "1",
    icon: "growth",
  },
  {
    sv: "1",
    icon: "briefcase",
  },
  {
    sv: "2",
    icon: "rocket",
  },
  {
    sv: "3",
    icon: "eye",
  },
  {
    sv: "4",
    icon: "megaphone",
  },
  {
    sv: "5",
    icon: "camera",
  },
  {
    sv: "6",
    icon: "billboard",
  },
  {
    sv: "7",
    icon: "gear",
  },
];

const itemsLook1 = [
  {
    icon: "calendar",
  },
  {
    icon: "growth",
  },
  {
    icon: "rocket",
  },
  {
    icon: "eye",
  },
  {
    icon: "megaphone",
  },
  {
    icon: "camera",
  },
  {
    icon: "billboard",
  },
  {
    icon: "gear",
  },
];

export function ServicesSection({ c }: { c: HomeContent["services"] }) {
  return (
    <section
      aria-labelledby="home-services-title"
      className="home-services-section__section"
      id="services"
    >
      <div className="home-services-section__container">
        <div className="home-services-section__intro">
          <div className="home-services-section__introInner">
            <span className="home-services-section__sectionLabel">
              {c.sectionLabel}
            </span>
            <h2 id="home-services-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <Cue say="open" />
            <div className="h2k">
              <ServicesRoute />
              <ul className="svc-line h2q">
                {c.items.map((item, i) => {
                  const look = itemsLook[i % itemsLook.length];
                  return (
                    <li key={i}>
                      <button type="button" data-sv={look.sv}>
                        <Icon name={look.icon} />
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <i className="h2t" aria-hidden="true">
                <RouteStar className="st4" />
              </i>
            </div>
            <SwipeCue until={735} />
          </div>
        </div>
        <div className="home-services-section__servicesContent">
          <ol
            className="home-services-section__serviceList"
            data-testid="home-services-list"
          >
            {c.items2.map((item, i) => {
              const look = itemsLook1[i % itemsLook1.length];
              return (
                <li key={i}>
                  <a
                    href={item.href}
                    className="home-services-section__serviceItem"
                  >
                    <span className="home-services-section__index">
                      {pad2(i + 1)}
                    </span>
                    <span className="home-services-section__media">
                      <Pic
                        image={item.image}
                        loading="lazy"
                        style={{
                          position: "absolute",
                          height: "100%",
                          width: "100%",
                          inset: "0",
                        }}
                      />
                    </span>
                    <span className="home-services-section__content">
                      <span className="home-services-section__titleLine">
                        <span className="home-services-section__icon">
                          <Icon name={look.icon} />
                        </span>
                        <strong>{item.strong}</strong>
                      </span>
                      <span className="home-services-section__summary">
                        {item.summary}
                      </span>
                    </span>
                    <span className="home-services-section__actionLabel">
                      {c.actionLabel}
                      <i aria-hidden="true" className="fas fa-arrow-left" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          <div className="home-services-section__servicesFooter">
            <a
              href="/services"
              className="brand-action-button__actionButton brand-action-button__primary brand-action-button__compact"
            >
              <ActionParts>{c.label}</ActionParts>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
