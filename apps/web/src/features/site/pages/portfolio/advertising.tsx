import type { PortfolioContent } from "@content/pages/portfolio";
import { ArrowDown, ArrowUp } from "@/features/site/pages/portfolio/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

export function AdvertisingSection({
  c,
}: {
  c: PortfolioContent["advertising"];
}) {
  return (
    <section className="wall" id="advertising-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="wl">
          <figure className="wl-big">
            <Pic image={c.image} loading="lazy" />
            <i className="lamp" />
            <figcaption>
              <b>{c.strong}</b>
              <span>{c.label2}</span>
            </figcaption>
          </figure>
          <div className="wl-r" {...swipe}>
            {c.blocks.map((item, i) => (
              <div key={i} className="wl-c" data-s={i + 1}>
                <div className="wl-t">
                  {item.figures.map((sub, j) => (
                    <figure key={j}>
                      <Pic image={sub.image} loading="lazy" />
                      <figcaption>{sub.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="car-row" data-car="wall">
          <button type="button" aria-label={c.ariaLabel}>
            <ArrowUp width="22" height="22" />
          </button>
          <a className="btn btn-primary" href="/contact">
            <PlainActionParts>{c.label3}</PlainActionParts>
          </a>
          <button type="button" aria-label={c.ariaLabel2}>
            <ArrowDown width="22" height="22" />
          </button>
        </div>
      </div>
    </section>
  );
}
