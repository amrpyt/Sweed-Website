import { type CSSProperties } from "react";
import type { ConsultingContent } from "@content/pages/service-consulting";
import { CheckIcon } from "@/features/site/art";
import {
  ConsultingStars,
  ConsultingStars2,
} from "@/features/site/pages/service-consulting/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function HeroSection({ c }: { c: ConsultingContent["hero"] }) {
  return (
    <section className="xh xh-biz " id="service-hero">
      <div className="xh-ph" aria-hidden="true">
        <Pic image={c.image} priority />
      </div>
      <ConsultingStars className="sk-stars xn xn-w " />
      <ConsultingStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <div className="bz-h" data-m="0">
            <div className="bz-ph">
              <header>
                <small>{c.small}</small>
                <b>{c.strong2}</b>
                <span>{c.label}</span>
              </header>
              <ul>
                {c.items.map((item, i) => (
                  <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                    <b>{item.strong}</b>
                    <p className="q">{item.text}</p>
                    <p className="d">
                      <CheckIcon width="18" height="18" />
                      {item.text2}
                    </p>
                  </li>
                ))}
              </ul>
              <footer>
                <span className="q">{c.label2}</span>
                <span className="d">{c.label3}</span>
              </footer>
            </div>
            <Cue say="compare" />
            <div className="bz-sw" role="group" aria-label={c.ariaLabel2}>
              <button type="button" className="on" data-m="0">
                {c.button}
              </button>
              <button type="button" data-m="1">
                {c.button2}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
