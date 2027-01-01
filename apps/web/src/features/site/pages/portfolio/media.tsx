import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import type { PortfolioContent } from "@content/pages/portfolio";
import { videos } from "@content/videos";
import { PlayIcon } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";
import { SwipeCue } from "@/features/site/cue";

export function MediaSection({ c }: { c: PortfolioContent["media"] }) {
  if (isHidden("portfolioMedia")) return null;
  return (
    <section className="film" id="media-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="cine">
          {c.figures.map((item, i) => (
            <figure key={i} className={i === 0 ? "on" : ""}>
              <Pic image={item.image} loading="lazy" />
              <figcaption>
                <i>{item.mark}</i>
                <b>{item.strong}</b>
                <span>{item.label}</span>
              </figcaption>
            </figure>
          ))}
          <TemporaryLabel>{c.label3}</TemporaryLabel>
          <button
            type="button"
            className="play"
            data-video={videos.portfolio}
            aria-label={c.ariaLabel}
          >
            <PlayIcon width="26" height="26" />
          </button>
        </div>
        <div className="reelbar">
          {c.figures.map((item, i) => (
            <button
              key={i}
              type="button"
              className={i === 0 ? "on" : ""}
              data-c={i}
            >
              <Pic image={item.image} loading="lazy" sizes="200px" />
              <b>{item.strong}</b>
              <u />
            </button>
          ))}
        </div>
        <SwipeCue until={860} />
        <div className="mid">
          <a className="btn btn-primary" href="/contact">
            <PlainActionParts>{c.label4}</PlainActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
