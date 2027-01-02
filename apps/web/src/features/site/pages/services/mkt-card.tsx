import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { Icon } from "@/features/site/icon";

const blocksLook = [
  { icon: "vision" },
  { icon: "hourglass" },
  { icon: "chat" },
  { icon: "calendar" },
  { icon: "briefcase" },
  { icon: "coins" },
];

export function MktCard({ c }: { c: ServicesContent["mktCard"] }) {
  return (
    <div className="wv w5">
      <div className="w5-f">
        {c.blocks.map((item, i) => {
          const look = blocksLook[i % blocksLook.length];
          return (
            <div
              key={i}
              style={
                { "--w": `${i * -9 + 100}%`, "--i": `${i}` } as CSSProperties
              }
            >
              <Icon name={look.icon} />
              <b>{item}</b>
            </div>
          );
        })}
        {Array.from({ length: 3 }, (_, i) => (
          <i key={i} className={`dt d${i + 1}`} />
        ))}
      </div>
      <div className="w5-r">
        <Icon name="report" />
        <div>
          <b>{c.strong}</b>
          <span>{c.label}</span>
        </div>
      </div>
    </div>
  );
}
