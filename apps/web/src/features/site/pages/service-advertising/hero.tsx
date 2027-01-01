import type { AdvertisingContent } from "@content/pages/service-advertising";
import {
  AdvertisingStars,
  AdvertisingStars2,
} from "@/features/site/pages/service-advertising/art";
import { Swl } from "@/features/site/pages/service/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: AdvertisingContent["hero"] }) {
  return (
    <section className="xh xh-ads " id="service-hero">
      <div className="xh-ph" aria-hidden="true">
        <Pic image={c.image} priority />
      </div>
      <AdvertisingStars className="sk-stars xn xn-w " />
      <AdvertisingStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <div className="bb bb-h">
            <div className="bb-f">
              <div className="on">
                <div className="b-a">
                  <Swl className="swl" />
                  <b>{c.strong2}</b>
                </div>
              </div>
              <div className="">
                <div className="b-b">
                  <Pic image={c.image2} loading="lazy" />
                </div>
              </div>
              <div className="">
                <div className="b-c">
                  <b>{c.strong3}</b>
                  <Swl className="swl" />
                </div>
              </div>
              <i className="gl" />
            </div>
            <div className="bb-l">
              {Array.from({ length: 4 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="bb-p">
              {Array.from({ length: 2 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
