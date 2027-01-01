import { type CSSProperties } from "react";
import type { ConsultingContent } from "@content/pages/service-consulting";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

const itemsLook = [
  { h: "24%" },
  { h: "38%" },
  { h: "56%" },
  { h: "76%" },
  { h: "100%" },
];

const cardsLook = [
  { icon: "binoculars" },
  { icon: "team" },
  { icon: "megaphone" },
  { icon: "gear" },
];

export function OneSection({ c }: { c: ConsultingContent["one"] }) {
  return (
    <section className="xg bz-b" id="x-one">
      <div className="container">
        <h2 data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p>{c.text}</p>
        <div className="bz-g">
          <article className="big">
            <div>
              <h3>{c.title2}</h3>
              <p>{c.text2}</p>
              <ul>
                {c.items.map((item, i) => (
                  <li key={i}>
                    <CheckIcon width="18" height="18" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <figure>
              <Pic image={c.image} loading="lazy" />
              <ol>
                {c.items2.map((item, i) => {
                  const look = itemsLook[i % itemsLook.length];
                  return (
                    <li
                      key={i}
                      style={{ "--h": look.h, "--i": `${i}` } as CSSProperties}
                    >
                      <u />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ol>
              <figcaption>{c.caption}</figcaption>
            </figure>
          </article>
          {c.cards.map((item, i) => {
            const look = cardsLook[i % cardsLook.length];
            return (
              <article key={i}>
                <i>
                  <Icon name={look.icon} />
                </i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
