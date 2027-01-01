import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import type { PortfolioContent } from "@content/pages/portfolio";
import { RouteStar } from "@/features/site/art";
import {
  BubbleIcon,
  HeartIcon,
  PlaneIcon,
} from "@/features/site/pages/portfolio/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

const buttonsLook = [{ icon: "coins" }, { icon: "pin" }, { icon: "briefcase" }];

const partsLook = [{ icon: "megaphone" }, { icon: "pie" }, { icon: "camera" }];

const blocksLook = [
  {
    paragraphsLook: [{ icon: "camera" }, { icon: "chat" }],
  },
  {
    paragraphsLook: [{ icon: "map" }, { icon: "shield" }],
  },
  {
    paragraphsLook: [{ icon: "team" }, { icon: "rocket" }],
  },
];

export function MarketingSection({ c }: { c: PortfolioContent["marketing"] }) {
  if (isHidden("portfolioMarketing")) return null;
  return (
    <section className="mkt" id="marketing-work">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container mk">
        <Cue say="choose" />
        <div className="mk-tabs">
          {c.buttons.map((item, i) => {
            const look = buttonsLook[i % buttonsLook.length];
            return (
              <button
                key={i}
                type="button"
                className={i === 0 ? "mk-t on" : "mk-t"}
                data-m={i}
              >
                <span className="mk-i">
                  <Icon name={look.icon} />
                </span>
                <b>{item.strong}</b>
                <i>{item.mark}</i>
                <small>{item.small}</small>
              </button>
            );
          })}
        </div>
        <div className="mk-mid">
          {Array.from({ length: 2 }, (_, i) => (
            <i key={i} className={i === 0 ? "orb a" : "orb b"} />
          ))}
          <RouteStar className="st4" />
          {partsLook.map((look, i) => (
            <span key={i} className={`fl f${i + 1}`}>
              <Icon name={look.icon} />
            </span>
          ))}
          <div className="mk-ph">
            <div className="mk-sc">
              {c.blocks.map((item, i) => (
                <div
                  key={i}
                  className={i === 0 ? "mk-g on" : "mk-g"}
                  data-g={i}
                >
                  <figure className="on">
                    <Pic image={item.image} loading="lazy" />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                  {item.figures.map((sub, j) => (
                    <figure key={j} className="">
                      <Pic image={sub.image} loading="lazy" />
                      <figcaption>{sub.caption}</figcaption>
                    </figure>
                  ))}
                  <div className="mk-u">
                    <span>
                      <RouteStar className="st4" />
                    </span>
                    <b>{item.strong}</b>
                  </div>
                </div>
              ))}
              <div className="mk-bars">
                {Array.from({ length: 4 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <TemporaryLabel>{c.label2}</TemporaryLabel>
              <div className="mk-act">
                <span>
                  <HeartIcon width="22" height="22" />
                </span>
                <span>
                  <BubbleIcon width="22" height="22" />
                </span>
                <span>
                  <PlaneIcon width="22" height="22" />
                </span>
              </div>
              <button
                type="button"
                className="mk-tap"
                aria-label={c.ariaLabel}
              />
            </div>
          </div>
        </div>
        <div className="mk-did">
          {c.blocks2.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div key={i} className={i === 0 ? "mk-d on" : "mk-d"} data-d={i}>
                <b>{c.strong}</b>
                {item.paragraphs.map((sub, j) => {
                  const subLook =
                    look.paragraphsLook[j % look.paragraphsLook.length];
                  return (
                    <p key={j}>
                      <span>
                        <Icon name={subLook.icon} />
                      </span>
                      {sub}
                    </p>
                  );
                })}
              </div>
            );
          })}
          <a className="btn btn-primary" href="/contact">
            <PlainActionParts>{c.label3}</PlainActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
