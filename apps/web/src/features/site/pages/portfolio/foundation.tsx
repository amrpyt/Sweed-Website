import type { PortfolioContent } from "@content/pages/portfolio";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

const cardsLook = [
  { icon: "target" },
  { icon: "chat" },
  { icon: "eye" },
  { icon: "rocket" },
];

export function FoundationSection({
  c,
}: {
  c: PortfolioContent["foundation"];
}) {
  return (
    <section className="fnd" id="foundation-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <Cue say="open" />
        <div className="fn">
          {c.cards.map((item, i) => {
            const look = cardsLook[i % cardsLook.length];
            return (
              <article
                key={i}
                className={i === 0 ? "fn-c on" : "fn-c"}
                tabIndex={0}
              >
                <Pic image={item.image} loading="lazy" />
                <span className="fn-i">
                  <Icon name={look.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mid">
          <a className="btn btn-primary" href="/contact">
            <PlainActionParts>{c.label2}</PlainActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
