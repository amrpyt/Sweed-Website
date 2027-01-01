import { TemporaryLabel } from "@/features/site/temporary";
import type { CSSProperties } from "react";
import { endOf, liveOffers, type LiveOffer } from "@content/offers";
import type { OffersContent } from "@content/pages/offers";
import { FreeTag, PlainActionParts } from "@/features/site/action-parts";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { OffersArt23 as Ring, OffersStars2 } from "./art";

type Content = OffersContent["live"];

export function LiveSection({ c }: { c: Content }) {
  const { big, small } = liveOffers();
  if (!big.length && !small.length) return null;
  return (
    <section className="lv-s" id="live-offers">
      <OffersStars2 className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="lv-g">
          {big.map((offer) => (
            <article key={offer.pick} className="tk big">
              <figure className="tk-p">
                <Pic image={offer.image} loading="lazy" />
              </figure>
              <div className="tk-l">
                <span className="tk-n">
                  <Icon name="calendar" />
                  {offer.badge}
                </span>
                <h3>
                  {offer.title}
                  {offer.free ? <FreeTag /> : null}
                </h3>
                <p>{offer.text}</p>
                <div className="tk-c">
                  <small>{offer.small}</small>
                  {offer.points.map((point) => (
                    <span key={point}>
                      <CheckIcon width="18" height="18" />
                      {point}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  data-pick={offer.pick}
                >
                  <PlainActionParts>{offer.button}</PlainActionParts>
                </button>
              </div>
              <div className="tk-r">
                <Temporary offer={offer} c={c} />
                <div className="rg">
                  <Ring />
                  <div>
                    <small>{c.left}</small>
                    <b data-d="">{offer.days}</b>
                    <small>{c.units[0]}</small>
                  </div>
                </div>
                <Countdown offer={offer} units={c.units} />
              </div>
            </article>
          ))}
          {small.map((offer) => (
            <article key={offer.pick} className="tk">
              <div className="tk-a">
                <span className="tk-i">
                  <Icon name={offer.icon} />
                </span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <div className="tk-f">
                  <small>{c.gain}</small>
                  <b>{offer.gain}</b>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  data-pick={offer.pick}
                >
                  <PlainActionParts>{offer.button}</PlainActionParts>
                </button>
              </div>
              <div className="tk-t">
                <Temporary offer={offer} c={c} />
                <small>{c.leftOn}</small>
                <Countdown offer={offer} units={c.units} />
                <u style={{ "--w": offer.bar } as CSSProperties} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const Temporary = ({ offer, c }: { offer: LiveOffer; c: Content }) =>
  offer.ends ? null : <TemporaryLabel>{c.temporary}</TemporaryLabel>;

/** الأرقام بتتحسب في المتصفح من تاريخ نهاية العرض. */
const Countdown = ({ offer, units }: { offer: LiveOffer; units: string[] }) => (
  <div className="cd" data-days={offer.days} data-end={endOf(offer)}>
    {units.map((unit) => (
      <span key={unit}>
        <b>00</b>
        {unit}
      </span>
    ))}
  </div>
);
