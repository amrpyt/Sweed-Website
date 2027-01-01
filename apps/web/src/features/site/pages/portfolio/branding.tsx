import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import type { PortfolioContent } from "@content/pages/portfolio";
import { BackArrow, ForwardArrow } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

const cardsLook = [
  { icon: "eye" },
  { icon: "chat" },
  { icon: "book" },
  { icon: "vision" },
  { icon: "plan" },
  { icon: "mic" },
];

export function BrandingSection({ c }: { c: PortfolioContent["branding"] }) {
  if (isHidden("portfolioBranding")) return null;
  return (
    <section className="brandw" id="branding-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="br-row">
        <div className="br-core">
          <div className="layers-stage" id="layersStage">
            {c.blocks.map((item, i) => (
              <div key={i} className={`ring r${i + 1}`}>
                <span>{item}</span>
              </div>
            ))}
            <div className="core-word">{c.text2}</div>
          </div>
        </div>
        <div className="sl">
          <div className="sl-stage">
            <div className="sl-projectsViewport" {...swipe}>
              <div className="sl-track">
                {c.cards.map((item, i) => {
                  const look = cardsLook[i % cardsLook.length];
                  return (
                    <article key={i} className="bc">
                      <figure>
                        <Pic image={item.image} loading="lazy" />
                        {item.label ? (
                          <TemporaryLabel>{item.label}</TemporaryLabel>
                        ) : null}
                      </figure>
                      <div className="bc-b">
                        <span className="bc-i">
                          <Icon name={look.icon} />
                        </span>
                        <h3>{item.title}</h3>
                        <i>{item.mark}</i>
                        <p>{item.text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="car-row" data-car="sl">
            <button type="button" aria-label={c.ariaLabel}>
              <BackArrow width="22" height="22" />
            </button>
            <a className="btn btn-primary" href="/services">
              <PlainActionParts>{c.label2}</PlainActionParts>
            </a>
            <button type="button" aria-label={c.ariaLabel2}>
              <ForwardArrow width="22" height="22" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
