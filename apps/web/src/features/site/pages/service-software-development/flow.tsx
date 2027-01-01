import { type CSSProperties } from "react";
import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { RouteStar } from "@/features/site/art";
import { Fw } from "@/features/site/pages/service-software-development/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

const blocksLook = [
  {
    icon: "chat",
    blocksLook: [{ icon: "consultant" }, { icon: "clock" }],
    icon2: "plan",
  },
  {
    icon: "briefcase",
    blocksLook: [{ icon: "coins" }, { icon: "factory" }],
    icon2: "compassRose",
  },
  {
    icon: "beam",
    blocksLook: [{ icon: "megaphone" }, { icon: "team" }],
    icon2: "report",
  },
  {
    icon: "pie",
    blocksLook: [{ icon: "board" }, { icon: "watch" }],
    icon2: "knight",
  },
];

export function FlowSection({ c }: { c: SoftwareDevelopmentContent["flow"] }) {
  return (
    <section className="xc fl-w" id="x-flow">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="choose" />
        <div className="fl-t" role="tablist">
          {c.buttons.map((item, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === 0 ? "true" : "false"}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="fl-b">
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div key={i} className="fb" role="tabpanel" hidden={i > 0}>
                <Fw className="fw" />
                <div className="fn q0" style={{ "--j": "0" } as CSSProperties}>
                  <figure>
                    <Pic image={item.image} loading="lazy" />
                  </figure>
                  <i>
                    <Icon name={look.icon} />
                  </i>
                  <b>{item.strong}</b>
                  <span>{item.label}</span>
                </div>
                <div className="fn ai" style={{ "--j": "1" } as CSSProperties}>
                  <em aria-hidden="true">
                    {Array.from({ length: 2 }, (_, j) => (
                      <u key={j} />
                    ))}
                    <RouteStar className="s4" />
                  </em>
                  <b>{c.strong}</b>
                  <span>{item.label2}</span>
                </div>
                <div className="f2">
                  {item.blocks.map((sub, j) => {
                    const subLook = look.blocksLook[j % look.blocksLook.length];
                    return (
                      <div
                        key={j}
                        className={`fn q${j + 2}`}
                        style={{ "--j": "2" } as CSSProperties}
                      >
                        <figure>
                          <Pic image={sub.image} loading="lazy" />
                        </figure>
                        <i>
                          <Icon name={subLook.icon} />
                        </i>
                        <b>{sub.strong}</b>
                        <span>{sub.label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="fn q4" style={{ "--j": "3" } as CSSProperties}>
                  <figure>
                    <Pic image={item.image2} loading="lazy" />
                  </figure>
                  <i>
                    <Icon name={look.icon2} />
                  </i>
                  <b>{item.strong2}</b>
                  <span>{item.label3}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
