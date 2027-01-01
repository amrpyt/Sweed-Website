import type { OffersContent } from "@content/pages/offers";
import { CheckIcon, ForwardArrow, RouteStar } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SomeOf } from "@/features/site/some-of";

const LOOKS = [
  { className: "pk", icon: "idea", button: "btn btn-ghost" },
  { className: "pk mid", icon: "growth", button: "btn btn-primary" },
  { className: "pk", icon: "summit", button: "btn btn-ghost" },
];

export function PackagesSection({ c }: { c: OffersContent["packages"] }) {
  return (
    <section className="pks" id="main-packages">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="pk-g">
          {c.cards.map((item, i) => {
            const look = LOOKS[i % LOOKS.length]!;
            return (
              <article key={i} className={look.className} data-pk={i}>
                <figure>
                  <Pic image={item.image} loading="lazy" />
                </figure>
                <span className="pk-s" aria-hidden="true">
                  {Array.from({ length: i + 1 }, (_, j) => (
                    <RouteStar key={j} className="st4" />
                  ))}
                </span>
                <span className="pk-i">
                  <Icon name={look.icon} />
                </span>
                <h3>{item.title}</h3>
                <i>{item.mark}</i>
                <ul>
                  {item.items.map((sub, j) => (
                    <li key={j}>
                      <CheckIcon width="18" height="18" />
                      {sub}
                    </li>
                  ))}
                </ul>
                <SomeOf />
                <button
                  type="button"
                  className={look.button}
                  data-pick={item.dataPick}
                >
                  <PlainActionParts>{item.label}</PlainActionParts>
                </button>
              </article>
            );
          })}
        </div>
        <div className="pk-x">
          <span>
            <Icon name="clock" />
            {c.label2}
          </span>
          <button type="button" id="cmpOpen">
            {c.button}
            <ForwardArrow width="22" height="22" />
          </button>
        </div>
      </div>
    </section>
  );
}
