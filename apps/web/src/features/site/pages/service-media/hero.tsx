import type { MediaContent } from "@content/pages/service-media";
import {
  MediaStars,
  MediaStars2,
} from "@/features/site/pages/service-media/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: MediaContent["hero"] }) {
  return (
    <section className="xh xh-film" id="service-hero">
      <div className="fl-bg">
        <div className="on">
          <Pic image={c.image} priority />
        </div>
        {c.blocks.map((item, i) => (
          <div key={i} className="">
            <Pic image={item.image} loading={i === 0 ? undefined : "lazy"} />
          </div>
        ))}
      </div>
      <MediaStars className="sk-stars xn xn-w " />
      <MediaStars2 className="sk-stars xn xn-m " />
      <div className="fl-v" aria-hidden="true">
        <i className="c0" />
        <i className="c1" />
        <i className="c2" />
        <i className="c3" />
        <span className="rec">
          <u />
          {c.label}
        </span>
        <span className="tc" dir="ltr">
          {c.label2}
        </span>
        <span className="sc">{c.label3}</span>
        <b className="fx" />
      </div>
      <div className="container">
        <ServiceTop c={c} />
      </div>
    </section>
  );
}
