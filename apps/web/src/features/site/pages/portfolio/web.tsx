import type { PortfolioContent } from "@content/pages/portfolio";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Cue } from "@/features/site/cue";

const blocksLook = [
  { backgroundImage: "var(--b0)" },
  { backgroundImage: "var(--b3)" },
  { backgroundImage: "var(--b1)" },
  { backgroundImage: "var(--b4)" },
  { backgroundImage: "var(--b2)" },
];

const blocksLook1 = [
  { icon: "consultant" },
  { icon: "checklist" },
  { icon: "report" },
  { icon: "clock" },
  { icon: "gear" },
];

export function WebSection({ c }: { c: PortfolioContent["web"] }) {
  return (
    <section className="webw" id="web-work" data-sweed-client-focused="true">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead reveal">{c.text}</p>
        <div className="web-grid">
          <div className="browser reveal" data-sweed-project-slider="true">
            <div
              className="portfolio-system-slider"
              aria-label={c.ariaLabel}
              data-slide="1"
            >
              {blocksLook.map((look, i) => (
                <div
                  key={i}
                  className={
                    i === 0
                      ? "portfolio-system-slide is-active"
                      : "portfolio-system-slide"
                  }
                  style={{ backgroundImage: look.backgroundImage }}
                  aria-hidden={i === 0 ? "false" : "true"}
                />
              ))}
              <div className="portfolio-system-caption">
                <b>{c.blocks[0]?.strong}</b>
                <span>{c.blocks[0]?.small}</span>
              </div>
              <div className="portfolio-system-dots">
                <i className="active" />
                {Array.from({ length: 4 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
          </div>
          <div className="ux-notes">
            <Cue say="choose" of=".ux-notes" />
            {c.blocks.map((item, i) => {
              const look = blocksLook1[i % blocksLook1.length];
              return (
                <div
                  key={i}
                  className={
                    i === 0
                      ? "note web-solution-card is-active"
                      : "note web-solution-card"
                  }
                >
                  <span className="web-solution-number">
                    <Icon name={look.icon} />
                  </span>
                  <span className="web-solution-copy">
                    <b>{item.strong}</b>
                    <small>{item.small}</small>
                  </span>
                </div>
              );
            })}
            <div className="web-service-action-row">
              <a className="btn btn-primary" href="/contact">
                <PlainActionParts>{c.label3}</PlainActionParts>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
