import { type CSSProperties } from "react";
import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { CheckIcon, RouteStar } from "@/features/site/art";
import {
  SoftwareDevelopmentArt,
  SoftwareDevelopmentStars,
  SoftwareDevelopmentStars2,
} from "@/features/site/pages/service-software-development/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: SoftwareDevelopmentContent["hero"] }) {
  return (
    <section className="xh xh-code " id="service-hero">
      <div className="xh-ph" aria-hidden="true">
        <Pic image={c.image} priority />
      </div>
      <SoftwareDevelopmentStars className="sk-stars xn xn-w " />
      <SoftwareDevelopmentStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <div className="cd-h">
            <div className="pp">
              {c.paragraphs.map((item, i) => (
                <p key={i} style={{ "--i": `${i}` } as CSSProperties}>
                  {item}
                </p>
              ))}
            </div>
            <div className="hb" aria-hidden="true">
              {Array.from({ length: 2 }, (_, i) => (
                <i key={i} />
              ))}
              <RouteStar className="s4" />
              <SoftwareDevelopmentArt />
            </div>
            <div className="br">
              <header>
                {Array.from({ length: 3 }, (_, i) => (
                  <u key={i} />
                ))}
                <b>{c.strong2}</b>
              </header>
              <ol>
                {c.items.map((item, i) => (
                  <li key={i}>
                    <i>
                      <CheckIcon width="18" height="18" />
                    </i>
                    <b>{item.strong}</b>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
