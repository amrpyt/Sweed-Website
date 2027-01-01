import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { SkNorth } from "@/features/site/art";
import { ServicesStars } from "@/features/site/pages/services/art";
import { Icon } from "@/features/site/icon";

const itemsLook = [
  { icon: "chat" },
  { icon: "binoculars" },
  { icon: "checklist" },
  { icon: "gear" },
  { icon: "pie" },
];

export function HowSection({ c }: { c: ServicesContent["how"] }) {
  return (
    <section className="vm" id="how">
      <ServicesStars className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="container">
        <div className="vm-r">
          <SkNorth uid="k10" className="sk-north vm-n" />
          <ol>
            {c.items.map((item, i) => {
              const look = itemsLook[i % itemsLook.length];
              return (
                <li key={i} style={{ "--i": `${i}` } as CSSProperties}>
                  <span className="vm-i">
                    <Icon name={look.icon} />
                  </span>
                  <b>
                    <i>{i + 1}</i>
                    {item.strong}
                  </b>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
