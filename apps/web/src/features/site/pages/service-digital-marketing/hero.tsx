import type { DigitalMarketingContent } from "@content/pages/service-digital-marketing";
import {
  DigitalMarketingArt,
  DigitalMarketingArt2,
  DigitalMarketingStars,
  DigitalMarketingStars2,
} from "@/features/site/pages/service-digital-marketing/art";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: DigitalMarketingContent["hero"] }) {
  return (
    <section className="xh xh-mkt " id="service-hero">
      <DigitalMarketingStars className="sk-stars xn xn-w " />
      <DigitalMarketingStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <DigitalMarketingArt
            uid="mtx"
            width="0"
            height="0"
            style={{ position: "absolute" }}
          />
          <div className="mk-h">
            <DigitalMarketingArt2 uid="mko" />
            <p>
              <b>{c.strong2}</b>
              <span data-words={JSON.stringify(c.month)}>{c.label}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
