import { type CSSProperties } from "react";
import type { DiagnosisContent } from "@content/pages/service-diagnosis";
import {
  DiagnosisStars3,
  DiagnosisStars4,
} from "@/features/site/pages/service-diagnosis/art";
import { RouteStar2 } from "@/features/site/pages/service/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

const itemsLook = [
  { icon: "map" },
  { icon: "binoculars" },
  { icon: "key" },
  { icon: "checklist" },
];

export function SheetSection({ c }: { c: DiagnosisContent["sheet"] }) {
  return (
    <section className="xw dg-s" id="x-sheet">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <DiagnosisStars3 className="sk-stars xn xn-w " />
      <DiagnosisStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <div>
          <h2 data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p>{c.text}</p>
          <ul className="xw-f">
            {c.items.map((item, i) => (
              <li key={i}>
                <b>{item.strong}</b>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="pg">
          <header>
            <b>{c.strong}</b>
            <span>{c.label}</span>
          </header>
          <ol>
            {c.items2.map((item, i) => {
              const look = itemsLook[i % itemsLook.length];
              return (
                <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                  <i>
                    <Icon name={look.icon} />
                  </i>
                  <b>{item.strong}</b>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ol>
          <RouteStar2 className="ps" />
        </div>
      </div>
    </section>
  );
}
