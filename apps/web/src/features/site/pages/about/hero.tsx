import type { AboutContent } from "@content/pages/about";
import { ChevronIcon } from "@/features/site/art";
import { HxMap, HxRoad, HxRose } from "./art";

export function HeroSection({ c }: { c: AboutContent["hero"] }) {
  return (
    <section className="about-hero" id="about-hero">
      <HxMap className="hx-map" />
      <HxRose className="hx-rose" />
      <HxRoad uid="rm" className="hx-road" />
      <div className="container">
        <div className="crumb">
          <span>{c.label}</span>
          <ChevronIcon width="15" height="15" />
          <b>{c.strong}</b>
        </div>
        <h1 id="heroTitle" data-fit="" suppressHydrationWarning>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h1>
        <p>{c.text}</p>
      </div>
    </section>
  );
}
