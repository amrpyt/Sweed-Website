import { type CSSProperties } from "react";
import type { ConsultingContent } from "@content/pages/service-consulting";
import { ConsultingArt } from "@/features/site/pages/service-consulting/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

const buttonsLook = [
  { x: "82%", y: "12%", icon: "key" },
  { x: "90%", y: "38%", icon: "chat" },
  { x: "90%", y: "64%", icon: "team" },
  { x: "82%", y: "90%", icon: "van" },
  { x: "18%", y: "90%", icon: "coins" },
  { x: "10%", y: "64%", icon: "book" },
  { x: "10%", y: "38%", icon: "report" },
  { x: "18%", y: "12%", icon: "hourglass" },
];

export function PainSection({ c }: { c: ConsultingContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="choose" />
        <div className="bz-o" data-picks="">
          <ConsultingArt />
          <div className="me">
            <Pic image={c.image} loading="lazy" />
            <b>{c.strong}</b>
          </div>
          {c.buttons.map((item, i) => {
            const look = buttonsLook[i % buttonsLook.length];
            return (
              <button
                key={i}
                type="button"
                aria-pressed="false"
                style={{ "--x": look.x, "--y": look.y } as CSSProperties}
              >
                <i>
                  <Icon name={look.icon} />
                </i>
                {item}
              </button>
            );
          })}
        </div>
        <p
          className="mk-a"
          aria-live="polite"
          data-words={JSON.stringify(c.after)}
        >
          {c.after[0]}
        </p>
      </div>
    </section>
  );
}
