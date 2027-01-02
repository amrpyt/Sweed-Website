import type { NewService } from "@content/new-services";
import { services, type ServicesContent } from "@content/pages/services";
import { CheckIcon, RouteStar, SkNorth } from "@/features/site/art";
import { ServicesStars2, VjL } from "@/features/site/pages/services/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { AdsCard } from "./ads-card";
import { BizCard } from "./biz-card";
import { BrandCard } from "./brand-card";
import { CodeCard } from "./code-card";
import { DiagCard } from "./diag-card";
import { FilmCard } from "./film-card";
import { IdentCard } from "./ident-card";
import { MktCard } from "./mkt-card";
import { NewCards } from "./new-list";
import { SomeOf } from "@/features/site/some-of";

/* ترتيب الخدمات زي ترتيب الكروت في المحتوى. */
const KEYS = [
  { key: "diag", icon: "beam" },
  { key: "biz", icon: "growth" },
  { key: "brand", icon: "rocket" },
  { key: "ident", icon: "eye" },
  { key: "mkt", icon: "megaphone" },
  { key: "film", icon: "camera" },
  { key: "ads", icon: "billboard" },
  { key: "code", icon: "gear" },
];

export function ListSection({
  c,
  added,
}: {
  c: ServicesContent["list"];
  added: NewService[];
}) {
  const cards = [
    <DiagCard key="diag" c={services.diagCard} />,
    <BizCard key="biz" c={services.bizCard} />,
    <BrandCard key="brand" c={services.brandCard} />,
    <IdentCard key="ident" c={services.identCard} />,
    <MktCard key="mkt" c={services.mktCard} />,
    <FilmCard key="film" c={services.filmCard} />,
    <AdsCard key="ads" c={services.adsCard} />,
    <CodeCard key="code" c={services.codeCard} />,
  ];

  return (
    <section className="vj" id="services-list" aria-label={c.ariaLabel}>
      <VjL className="vj-l" />
      <div className="vj-d">
        <SkNorth uid="k11" className="sk-north " />
      </div>
      <ServicesStars2 className="sk-stars " />
      <div className="container">
        {c.cards.map((item, i) => {
          const { key, icon } = KEYS[i % KEYS.length]!;
          return (
            <article
              key={key}
              className="vx"
              id={`svc-${key}`}
              aria-labelledby={`t-${key}`}
            >
              <div className="vx-t">
                <h2 className="vx-h" id={`t-${key}`}>
                  <i>
                    <Icon name={icon} />
                  </i>
                  <span>{item.label}</span>
                  <b aria-hidden="true">{i + 1}</b>
                </h2>
                <h3>
                  {`${item.title} `}
                  <span className="hl">{item.highlight}</span>
                </h3>
                <p>{item.text}</p>
                <ul aria-label={c.ariaLabel2}>
                  {item.items.map((sub, j) => (
                    <li key={j}>
                      <CheckIcon width="18" height="18" />
                      {sub}
                    </li>
                  ))}
                </ul>
                <SomeOf />
                <div>
                  <a href={item.href} className="btn btn-primary">
                    <PlainActionParts>{c.label}</PlainActionParts>
                  </a>
                </div>
              </div>
              <div className="vx-s" aria-hidden="true">
                <RouteStar className="st4" />
                <b>{i + 1}</b>
              </div>
              <div className="vx-w">{cards[i]}</div>
            </article>
          );
        })}
        <NewCards c={c} services={added} />
      </div>
    </section>
  );
}
