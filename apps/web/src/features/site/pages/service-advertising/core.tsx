import type { AdvertisingContent } from "@content/pages/service-advertising";
import { BackArrow, CheckIcon, ForwardArrow } from "@/features/site/art";
import { Swl } from "@/features/site/pages/service/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Logo, Scene } from "@/features/site/pages/service/scene";

import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";
export function CoreSection({ c }: { c: AdvertisingContent["core"] }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <div className="ad-c">
          <div className="ad-s">
            <figure className="on">
              <div className="rs">
                <Pic image={c.image} loading="lazy" />
                <div className="bb ">
                  <div className="bb-f">
                    <div className="on">
                      <div className="b-a">
                        <Swl className="swl" />
                        <b>{c.strong}</b>
                      </div>
                    </div>
                    <i className="gl" />
                  </div>
                  <div className="bb-l">
                    {Array.from({ length: 4 }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                  <div className="bb-p">
                    {Array.from({ length: 2 }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                </div>
              </div>
            </figure>
            <figure className="">
              <Scene box={[1024, 701]} photo="service-identity-01">
                {() => (
                  <Logo
                    at="matrix(.978 .208 0 1 556 196)"
                    size={112}
                    max={470}
                    look="neo fx1"
                    mark="#ed2062"
                    word="#fff1dc"
                  >
                    <text y="33.6" fontSize="112">
                      {c.signName}
                    </text>
                  </Logo>
                )}
              </Scene>
            </figure>
            {c.figures.map((item, i) => (
              <figure key={i} className="">
                <Pic image={item.image} loading="lazy" />
              </figure>
            ))}
          </div>
          <div className="ad-i">
            <div aria-live="polite">
              {c.cards.map((card, i) => (
                <article key={card.title} hidden={i > 0}>
                  <i>
                    <Icon name={card.icon} />
                  </i>
                  <h3>{card.title}</h3>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}>
                        <CheckIcon width="18" height="18" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <SomeOf />
                </article>
              ))}
            </div>
            <p>
              <button type="button" className="ab-n" aria-label={c.next}>
                <ForwardArrow width="22" height="22" />
              </button>
              <button type="button" className="ab-p" aria-label={c.back}>
                <BackArrow width="22" height="22" />
              </button>
            </p>
          </div>
        </div>
        <Cue say="open" />
        <div className="ad-l">
          {c.cards.map((card, i) => (
            <button
              key={card.title}
              type="button"
              className={i === 0 ? "on" : ""}
            >
              <i>
                <Icon name={card.icon} />
              </i>
              <b>{card.button}</b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
