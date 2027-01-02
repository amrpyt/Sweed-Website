import { type CSSProperties } from "react";
import type { ConsultingContent } from "@content/pages/service-consulting";
import { CheckIcon, RouteStar } from "@/features/site/art";
import {
  ConsultingStars3,
  ConsultingStars4,
} from "@/features/site/pages/service-consulting/art";
import { RouteStar2 } from "@/features/site/pages/service/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

const itemsLook = [
  { icon: "chat" },
  { icon: "target" },
  { icon: "coins" },
  { icon: "gear" },
  { icon: "shield" },
  { icon: "rings" },
];

export function YearSection({ c }: { c: ConsultingContent["year"] }) {
  return (
    <section className="xw bz-y" id="x-year">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <ConsultingStars3 className="sk-stars xn xn-w " />
      <ConsultingStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <h2 data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p>{c.text}</p>
        <ol className="bz-l">
          {c.items.map((item, i) => {
            const look = itemsLook[i % itemsLook.length];
            return (
              <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                <i>
                  <Icon name={look.icon} />
                </i>
                <b>{item}</b>
              </li>
            );
          })}
          <RouteStar2 />
        </ol>
        <Cue say="choose" of=".bz-yt" />
        <div className="bz-yc">
          <div className="bz-yt" role="group" aria-label={c.choose}>
            {c.times.map((time, i) => (
              <button
                key={time.name}
                type="button"
                className={i === c.first ? "on" : ""}
                aria-pressed={i === c.first}
                data-m={time.months.join(",")}
              >
                {time.name}
              </button>
            ))}
          </div>
          <ul className="bz-m">
            {c.months.map((item, i) => (
              <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                <RouteStar className="s4" />
                {item}
              </li>
            ))}
          </ul>
          <div className="bz-yl">
            {c.times.map((time, i) => (
              <ul key={time.name} hidden={i !== c.first}>
                {time.tasks.map((task) => (
                  <li key={task.strong}>
                    <CheckIcon width="18" height="18" />
                    <b>{task.strong}</b>
                    <span>{task.label}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
