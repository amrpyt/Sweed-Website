import type { OffersContent } from "@content/pages/offers";
import { ChevronIcon, SkNorth, SkRose } from "@/features/site/art";
import { OffersStars } from "@/features/site/pages/offers/art";
import { PlainActionParts } from "@/features/site/action-parts";

export function HeroSection({ c }: { c: OffersContent["hero"] }) {
  return (
    <section className="o-hero" id="offers-hero">
      <OffersStars className="sk-stars " />
      <SkRose className="sk-rose hr" />
      <SkNorth uid="k6" className="sk-north hn" />
      <div className="container">
        <div className="crumb">
          <span>{c.label}</span>
          <ChevronIcon width="15" height="15" />
          <b>{c.strong}</b>
        </div>
        <h1 data-fit="" suppressHydrationWarning>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h1>
        <p>{c.text}</p>
        <div className="btns">
          {c.links.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className={i === 0 ? "btn btn-primary" : "btn btn-ghost light"}
            >
              <PlainActionParts>{item.label}</PlainActionParts>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
