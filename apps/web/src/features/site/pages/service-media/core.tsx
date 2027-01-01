import { type CSSProperties } from "react";
import type { MediaContent } from "@content/pages/service-media";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { pad2 } from "@/features/site/format";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";

const blocksLook = [
  {
    buttonsLook: [
      { n: "1", x: "18%", w: "22%", icon: "billboard" },
      { n: "2", x: "40%", w: "20%", icon: "map" },
      { n: "3", x: "60%", w: "18%", icon: "coffee" },
      { n: "4", x: "78%", w: "22%", icon: "eye" },
    ],
  },
  {
    buttonsLook: [
      { n: "5", x: "14%", w: "14%", icon: "megaphone" },
      { n: "6", x: "29%", w: "19%", icon: "pigeon" },
      { n: "7", x: "49%", w: "19%", icon: "target" },
      { n: "8", x: "69%", w: "31%", icon: "key" },
    ],
  },
  {
    buttonsLook: [
      { n: "9", x: "36%", w: "22%", icon: "camera" },
      { n: "10", x: "58%", w: "20%", icon: "compass" },
      { n: "11", x: "78%", w: "22%", icon: "mic" },
    ],
  },
];

export function CoreSection({ c }: { c: MediaContent["core"] }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <div className="fl-e">
          <div className="fl-mo">
            {c.cards.map((item, i) => (
              <article key={i} hidden={i > 0}>
                <figure>
                  <Pic image={item.image} loading="lazy" />
                  <span className="nb" dir="ltr">
                    {pad2(i + 1)}
                  </span>
                </figure>
                <div>
                  <small>{item.small}</small>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.items.map((sub, j) => (
                      <li key={j}>
                        <CheckIcon width="18" height="18" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <SomeOf />
                </div>
              </article>
            ))}
          </div>
          <Cue say="open" />
          <div className="fl-t">
            <div className="rl" aria-hidden="true">
              {Array.from({ length: 41 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="tr">
              <span>{c.label2}</span>
              <div>
                <button
                  type="button"
                  data-n="0"
                  style={{ "--x": "0%", "--w": "34%" } as CSSProperties}
                  className="on"
                >
                  <Icon name="idea" />
                  <b>{c.strong}</b>
                </button>
              </div>
            </div>
            {c.blocks.map((item, i) => {
              const look = blocksLook[i % blocksLook.length];
              return (
                <div key={i} className="tr">
                  <span>{item.label}</span>
                  <div>
                    {item.buttons.map((sub, j) => {
                      const subLook =
                        look.buttonsLook[j % look.buttonsLook.length];
                      return (
                        <button
                          key={j}
                          type="button"
                          data-n={subLook.n}
                          style={
                            {
                              "--x": subLook.x,
                              "--w": subLook.w,
                            } as CSSProperties
                          }
                          className=""
                        >
                          <Icon name={subLook.icon} />
                          <b>{sub}</b>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <u className="ph" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
