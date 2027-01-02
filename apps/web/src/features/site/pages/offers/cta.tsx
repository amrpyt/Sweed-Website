import type { OffersContent } from "@content/pages/offers";
import { OffersStars3 } from "@/features/site/pages/offers/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { OfferForm } from "./offer-form";

export function CtaSection({ c }: { c: OffersContent["cta"] }) {
  return (
    <section className="o-cta" id="offers-cta">
      <OffersStars3 className="sk-stars " />
      <div className="container wide">
        <div className="cg">
          <div>
            <span className="eyebrow">{c.label}</span>
            <h2 data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            <a href={c.href} className="btn btn-ghost light">
              <PlainActionParts>{c.label2}</PlainActionParts>
            </a>
          </div>
          <OfferForm c={c} />
        </div>
      </div>
    </section>
  );
}
