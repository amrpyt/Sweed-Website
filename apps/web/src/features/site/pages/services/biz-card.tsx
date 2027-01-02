import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { ServicesArt } from "@/features/site/pages/services/art";
import { Icon } from "@/features/site/icon";
import { Cue } from "@/features/site/cue";

const partsLook = [{ icon: "growth" }, { icon: "pie" }, { icon: "team" }];

const partsLook1 = [
  { x: "50%", y: "12%", p: "82%", q: "68%", icon: "key" },
  { x: "84%", y: "28%", p: "18%", q: "68%", icon: "calendar" },
  { x: "84%", y: "72%", p: "50%", q: "68%", icon: "briefcase" },
  { x: "50%", y: "88%", p: "82%", q: "87%", icon: "consultant" },
  { x: "16%", y: "72%", p: "18%", q: "87%", icon: "team" },
  { x: "16%", y: "28%", p: "50%", q: "87%", icon: "report" },
];

export function BizCard({ c }: { c: ServicesContent["bizCard"] }) {
  return (
    <div className="wv w2">
      <Cue say="compare" />
      <div className="wsw" role="group" aria-label={c.ariaLabel}>
        <button type="button" className="on" data-s="0">
          {c.button}
        </button>
        <button type="button" data-s="1">
          {c.button2}
        </button>
      </div>
      <div className="w2-b">
        <ServicesArt />
        {c.parts.map((item, i) => {
          const look = partsLook[i % partsLook.length];
          return (
            <span
              key={i}
              className="r2"
              style={{ "--p": `${i * -32 + 82}%` } as CSSProperties}
            >
              <Icon name={look.icon} />
              {item}
            </span>
          );
        })}
        {c.parts2.map((item, i) => {
          const look = partsLook1[i % partsLook1.length];
          return (
            <span
              key={i}
              className="q2"
              style={
                {
                  "--x": look.x,
                  "--y": look.y,
                  "--p": look.p,
                  "--q": look.q,
                } as CSSProperties
              }
            >
              <Icon name={look.icon} />
              {item}
            </span>
          );
        })}
        <div className="o2">
          <Icon name="consultant" />
          <b>{c.strong}</b>
        </div>
      </div>
      <p
        className="w2-t"
        aria-live="polite"
        data-before={c.text}
        data-after={c.textAfter}
      >
        {c.text}
      </p>
    </div>
  );
}
