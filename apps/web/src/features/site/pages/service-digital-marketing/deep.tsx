import { type CSSProperties } from "react";
import type { DigitalMarketingContent } from "@content/pages/service-digital-marketing";
import {
  DigitalMarketingStars3,
  DigitalMarketingStars4,
  MkM,
  MkM2,
  MkM3,
  MkM4,
  MkM5,
  MkM6,
  MkM7,
  MkM8,
} from "@/features/site/pages/service-digital-marketing/art";
import { Pic } from "@/features/site/pic";

const itemsLook = [
  { art: MkM },
  { art: MkM2 },
  { art: MkM3 },
  { art: MkM4 },
  { art: MkM5 },
  { art: MkM6 },
  { art: MkM7 },
  { art: MkM8 },
];

export function DeepSection({ c }: { c: DigitalMarketingContent["deep"] }) {
  return (
    <section className="xw mk-d" id="x-deep">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <DigitalMarketingStars3 className="sk-stars xn xn-w " />
      <DigitalMarketingStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <h2 data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p>{c.text}</p>
        <ol>
          {c.items.map((item, i) => {
            const look = itemsLook[i % itemsLook.length];
            return (
              <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                <look.art className="mk-m " />
                <b>{item.strong}</b>
                <span>{item.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
