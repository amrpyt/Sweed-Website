import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { RouteStar } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

const blocksLook = [
  { d: "0.64s", icon: "rocket" },
  { d: "0.48s", icon: "camera" },
  { d: "0.32s", icon: "eye" },
  { d: "0.16s", icon: "pigeon" },
  { d: "0.00s", icon: "binoculars" },
];

export function BrandCard({ c }: { c: ServicesContent["brandCard"] }) {
  return (
    <div className="wv w3">
      <figure>
        <Pic image={c.image} loading="lazy" />
      </figure>
      <div className="w3-s">
        <i className="w3-x">
          <RouteStar className="st4" />
        </i>
        {c.blocks.map((item, i) => {
          const look = blocksLook[i % blocksLook.length];
          return (
            <div
              key={i}
              style={
                { "--w": `${i * 11 + 56}%`, "--d": look.d } as CSSProperties
              }
            >
              <b>{i * -1 + 5}</b>
              <Icon name={look.icon} />
              <span>{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
