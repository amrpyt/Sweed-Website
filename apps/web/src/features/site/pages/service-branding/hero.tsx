import type { BrandingContent } from "@content/pages/service-branding";
import {
  BrandingStars,
  BrandingStars2,
} from "@/features/site/pages/service-branding/art";
import { RouteStar2 } from "@/features/site/pages/service/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: BrandingContent["hero"] }) {
  return (
    <section className="xh xh-brand " id="service-hero">
      <BrandingStars className="sk-stars xn xn-w " />
      <BrandingStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <div className="bl">
            <div className="bd bd-h">
              <RouteStar2 className="bd-s" />
              <Pic image={c.image} priority />
              <div className="bd-r">
                {c.imgs.map((item, i) => (
                  <Pic key={i} image={item.image} />
                ))}
              </div>
              <i className="bd-l" aria-hidden="true" />
            </div>
            <span className="bl1">{c.label}</span>
            <span className="bl2">{c.label2}</span>
            <span className="bl3">{c.label3}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
