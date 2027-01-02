import type { BrandingContent } from "@content/pages/service-branding";
import { CheckIcon } from "@/features/site/art";
import { BrandingStars4 } from "@/features/site/pages/service-branding/art";
import { RouteStar2 } from "@/features/site/pages/service/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";

export function PacksSection({ c }: { c: BrandingContent["packs"] }) {
  return (
    <section className="xg" id="x-packs">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="choose" of=".bp-n" />
        <div className="bp" data-l="0">
          <div className="bp-c">
            <div className="bp-now" role="status">
              <button type="button">
                <span>{c.now}</span>
                <b>{c.cards[0]!.title}</b>
              </button>
            </div>
            <div
              className="bp-n"
              role="group"
              aria-label={c.choose}
              data-picks=""
            >
              {c.needs.map((need, i) => (
                <button
                  key={need.label}
                  type="button"
                  aria-pressed={i === 0}
                  className={i === 0 ? "on" : ""}
                  data-l={need.floor}
                >
                  <i>
                    <Icon name={need.icon} />
                  </i>
                  {need.label}
                </button>
              ))}
            </div>
          </div>
          <div className="bp-b">
            <BrandingStars4 className="sk-stars xn" />
            <div className="bd ">
              <RouteStar2 className="bd-s" />
              <Pic image={c.image} />
              <div className="bd-r">
                {c.imgs.map((item, i) => (
                  <Pic key={i} image={item.image} />
                ))}
              </div>
              <i className="bd-l" aria-hidden="true" />
            </div>
            <ol>
              {c.floors.map((item, i) => (
                <li key={i}>
                  <button type="button" data-l={i}>
                    {item}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="bp-r">
            {c.cards.map((item, i) => (
              <article key={i} hidden={i > 0}>
                <small>{c.small}</small>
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
                <SomeOf />
                <a href="/offers" className="btn btn-primary">
                  <PlainActionParts>{c.more}</PlainActionParts>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
