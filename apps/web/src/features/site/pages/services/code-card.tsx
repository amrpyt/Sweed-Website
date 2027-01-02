import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

const buttonsLook = [{ icon: "team" }, { icon: "compassRose" }];

const itemsLook = [{ className: "n" }, { className: "" }, { className: "g" }];

const marksLook = [
  { h: "38%" },
  { h: "52%" },
  { h: "45%" },
  { h: "66%" },
  { h: "58%" },
  { h: "78%" },
  { h: "92%" },
];

export function CodeCard({ c }: { c: ServicesContent["codeCard"] }) {
  return (
    <div className="wv w8" data-u="0">
      <Cue say="compare" />
      <div className="wsw" role="group" aria-label={c.ariaLabel}>
        <button type="button" data-u="0" className="on">
          <Icon name="consultant" />
          {c.button}
        </button>
        {c.buttons.map((item, i) => {
          const look = buttonsLook[i % buttonsLook.length];
          return (
            <button key={i} type="button" data-u={i + 1}>
              <Icon name={look.icon} />
              {item}
            </button>
          );
        })}
      </div>
      <div className="w8-m">
        <div className="w8-h">
          {Array.from({ length: 3 }, (_, i) => (
            <i key={i} />
          ))}
          <b>{c.strong}</b>
        </div>
        <div className="w8-t">
          <section className="on">
            <b>{c.strong2}</b>
            <div className="w8-p">
              <figure>
                <Pic image={c.image} loading="lazy" />
              </figure>
              <div>
                <span>{c.label}</span>
                <u />
                <u className="s" />
                <strong>{c.strong3}</strong>
              </div>
            </div>
            <p>
              <CheckIcon width="18" height="18" />
              {c.text}
            </p>
          </section>
          <section>
            <b>{c.strong4}</b>
            <ul>
              {c.items.map((item, i) => {
                const look = itemsLook[i % itemsLook.length];
                return (
                  <li key={i}>
                    <span>
                      <Icon name="briefcase" />
                      {item.label}
                    </span>
                    <em className={look.className}>{item.em}</em>
                  </li>
                );
              })}
            </ul>
          </section>
          <section>
            <b>{c.strong5}</b>
            <div className="w8-g">
              {marksLook.map((look, i) => (
                <i key={i} style={{ "--h": look.h } as CSSProperties} />
              ))}
            </div>
            <p>
              <Icon name="growth" />
              {c.text2}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
