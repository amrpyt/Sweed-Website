import type { OffersContent } from "@content/pages/offers";
import { BackArrow, CheckIcon, ForwardArrow } from "@/features/site/art";
import {
  OffersArt,
  OffersArt10,
  OffersArt11,
  OffersArt12,
  OffersArt13,
  OffersArt14,
  OffersArt15,
  OffersArt16,
  OffersArt17,
  OffersArt18,
  OffersArt19,
  OffersArt2,
  OffersArt20,
  OffersArt21,
  OffersArt22,
  OffersArt3,
  OffersArt4,
  OffersArt5,
  OffersArt6,
  OffersArt7,
  OffersArt8,
  OffersArt9,
} from "@/features/site/pages/offers/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SwipeCue } from "@/features/site/cue";

const SERVICES = [
  { key: "consult", icon: "growth" },
  { key: "brand", icon: "rocket" },
  { key: "ident", icon: "eye" },
  { key: "mkt", icon: "megaphone" },
  { key: "film", icon: "camera" },
  { key: "ads", icon: "billboard" },
  { key: "web", icon: "board" },
  { key: "code", icon: "gear" },
];

/* الكروت في المحتوى 3 لفات على الخدمات بنفس الترتيب: الوسط، وبعده البداية، وبعده الكامل. */
const LEVELS = [1, 0, 2];

/* رسمة كل كارت بترتيب الكروت. */
const ARTS = [
  OffersArt,
  OffersArt2,
  OffersArt3,
  OffersArt4,
  OffersArt5,
  OffersArt6,
  OffersArt7,
  OffersArt8,
  OffersArt9,
  OffersArt10,
  OffersArt11,
  OffersArt12,
  OffersArt13,
  OffersArt6,
  OffersArt14,
  OffersArt15,
  OffersArt16,
  OffersArt17,
  OffersArt18,
  OffersArt19,
  OffersArt20,
  OffersArt6,
  OffersArt21,
  OffersArt22,
];

const lookOf = (i: number) => {
  const service = SERVICES[i % SERVICES.length]!;
  const level = LEVELS[Math.floor(i / SERVICES.length) % LEVELS.length]!;
  return { ...service, level, Art: ARTS[i % ARTS.length]! };
};

export function ServiceSection({ c }: { c: OffersContent["service"] }) {
  return (
    <section className="ofs" id="service-offers">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="tb">
        <div className="tb-in" role="group" aria-label={c.ariaLabel}>
          <button type="button" className="on" data-t="all">
            <Icon name="star" />
            {c.button}
          </button>
          {c.buttons.map((item, i) => {
            const look = SERVICES[i % SERVICES.length]!;
            return (
              <button key={i} type="button" data-t={look.key}>
                <Icon name={look.icon} />
                {item}
              </button>
            );
          })}
        </div>
        <SwipeCue until={1199} />
      </div>
      <div className="sl" id="ofAll">
        <div className="sl-stage">
          <div className="sl-projectsViewport">
            <div className="sl-track">
              {c.cards.map((item, i) => {
                const { key, icon, level, Art } = lookOf(i);
                return (
                  <article
                    key={i}
                    className={`oc oc-${key}`}
                    data-c={key}
                    data-l={level}
                  >
                    <div className="oc-h">
                      <Pic image={item.image} loading="lazy" />
                      <Art />
                    </div>
                    <div className="oc-b">
                      <span className="oc-t">
                        <Icon name={icon} />
                        {item.label}
                        <i className="lv">
                          {Array.from({ length: level + 1 }, (_, j) => (
                            <u key={j} />
                          ))}
                        </i>
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                      <ul>
                        {item.items.map((sub, j) => (
                          <li key={j}>
                            <CheckIcon width="18" height="18" />
                            {sub}
                          </li>
                        ))}
                      </ul>
                      <div className="oc-f">
                        <span>
                          <Icon name="clock" />
                          {item.label2}
                        </span>
                        <button type="button" data-pick={item.dataPick}>
                          {c.button2}
                          <ForwardArrow width="22" height="22" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        <div className="car-row" data-car="sl">
          <button type="button" aria-label={c.ariaLabel2}>
            <BackArrow width="22" height="22" />
          </button>
          <a href="#offers-cta" className="btn btn-primary">
            <PlainActionParts>{c.label2}</PlainActionParts>
          </a>
          <button type="button" aria-label={c.ariaLabel3}>
            <ForwardArrow width="22" height="22" />
          </button>
        </div>
      </div>
      <div className="container">
        <div className="oc-g" id="ofThree" hidden />
      </div>
    </section>
  );
}
