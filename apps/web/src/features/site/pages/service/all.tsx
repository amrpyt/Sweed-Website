import type { CSSProperties } from "react";
import { RouteStar } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "./title";
import type { Parts } from "./types";

/** كل اللي جوه الخدمة. look شكل الصف في الصفحة دي. */
export function AllSection({ c, look = "" }: { c: Parts; look?: string }) {
  return (
    <section className={`xa ${look}`} id="x-all">
      <SectionTitle c={c} />
      <div className="container">
        <div className={`xa-g n${c.cards.length}`}>
          {c.cards.map((card, i) => (
            <article key={i} style={{ "--i": `${i}` } as CSSProperties}>
              <header>
                <figure>
                  <Pic image={card.image} loading="lazy" />
                </figure>
                <i>
                  <Icon name={card.icon} />
                </i>
                <h3>{card.title}</h3>
              </header>
              <ul>
                {card.items.map((item, j) => (
                  <li key={j}>
                    <i className="xa-n">
                      <RouteStar className="s4" />
                      <b>{j + 1}</b>
                    </i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
