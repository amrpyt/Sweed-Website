import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import type { PortfolioContent } from "@content/pages/portfolio";
import { BackArrow, ForwardArrow } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

export function ConsultingSection({
  c,
}: {
  c: PortfolioContent["consulting"];
}) {
  if (isHidden("portfolioConsulting")) return null;
  return (
    <section className="consult" id="consulting-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="sl">
        <div className="sl-stage">
          <div className="sl-projectsViewport" {...swipe}>
            <div className="sl-track">
              {c.cards.map((item, i) => (
                <article key={i} className="cs">
                  <Pic image={item.image} loading="lazy" />
                  <span className="stt">{item.label}</span>
                  <TemporaryLabel>{c.label2}</TemporaryLabel>
                  <div className="cs-b">
                    <h3>{item.title}</h3>
                    <i>{item.mark}</i>
                    <p>
                      <b>{c.strong}</b>
                      {item.text}
                    </p>
                    <p className="ok">
                      <b>{c.strong2}</b>
                      {item.text2}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="car-row" data-car="sl">
          <button type="button" aria-label={c.ariaLabel}>
            <BackArrow width="22" height="22" />
          </button>
          <a className="btn btn-primary" href="/contact">
            <PlainActionParts>{c.label3}</PlainActionParts>
          </a>
          <button type="button" aria-label={c.ariaLabel2}>
            <ForwardArrow width="22" height="22" />
          </button>
        </div>
      </div>
    </section>
  );
}
