import type { PortfolioContent } from "@content/pages/portfolio";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

const blocksLook = [
  {
    figuresLook: [
      { icon: "factory" },
      { icon: "coins" },
      { icon: "growth" },
      { icon: "board" },
      { icon: "briefcase" },
      { icon: "coffee" },
      { icon: "pin" },
    ],
  },
  {
    figuresLook: [
      { icon: "shield" },
      { icon: "clock" },
      { icon: "rocket" },
      { icon: "book" },
      { icon: "rings" },
      { icon: "team" },
      { icon: "star" },
    ],
  },
];

export function SectorsSection({ c }: { c: PortfolioContent["sectors"] }) {
  return (
    <section id="sectors" data-sweed-visuals="true">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      {c.blocks.map((item, i) => {
        const look = blocksLook[i % blocksLook.length];
        return (
          <div key={i} className={`mq m${i + 1}`} {...swipe}>
            <div className="mq-t">
              <div className="mq-g">
                {item.figures.map((sub, j) => {
                  const subLook = look.figuresLook[j % look.figuresLook.length];
                  return (
                    <figure key={j} className="sc">
                      <Pic image={sub.image} loading="lazy" />
                      <figcaption>
                        <span>
                          <Icon name={subLook.icon} />
                        </span>
                        {sub.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
      <div className="mid">
        <a className="btn btn-primary" href="/contact">
          <PlainActionParts>{c.label2}</PlainActionParts>
        </a>
      </div>
    </section>
  );
}
