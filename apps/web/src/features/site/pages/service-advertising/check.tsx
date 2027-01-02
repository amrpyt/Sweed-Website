import { type CSSProperties } from "react";
import type { AdvertisingContent } from "@content/pages/service-advertising";
import { CheckIcon } from "@/features/site/art";
import {
  AdvertisingStars3,
  AdvertisingStars4,
} from "@/features/site/pages/service-advertising/art";
import { Pic } from "@/features/site/pic";

export function CheckSection({ c }: { c: AdvertisingContent["check"] }) {
  return (
    <section className="xw ad-q" id="x-check">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <AdvertisingStars3 className="sk-stars xn xn-w " />
      <AdvertisingStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <div>
          <h2 data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p>{c.text}</p>
        </div>
        <div className="ck">
          <header>
            <b>{c.strong}</b>
            <span>{c.label}</span>
          </header>
          <ol>
            {c.items.map((item, i) => (
              <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                <i>
                  <CheckIcon width="18" height="18" />
                </i>
                {item}
              </li>
            ))}
          </ol>
          <div className="sl">
            <b>{c.strong2}</b>
            <span>{c.label2}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
