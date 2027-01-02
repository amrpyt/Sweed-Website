import { type CSSProperties } from "react";
import type { AdvertisingContent } from "@content/pages/service-advertising";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function PainSection({ c }: { c: AdvertisingContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <div className="ad-v" style={{ "--k": "0" } as CSSProperties}>
          <div className="rdw">
            <Pic image={c.image} loading="lazy" />
            {c.blocks.map((item, i) => (
              <div key={i} className={`bd b${i + 1}`}>
                {i === 1 ? <Icon name="beam" /> : null}
                <b>{item.strong}</b>
                {item.parts.map((sub, j) => (
                  <span key={j}>{sub}</span>
                ))}
              </div>
            ))}
          </div>
          <Cue say="away" />
          <div className="ad-r">
            <span>{c.label2}</span>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="0"
              aria-label={c.ariaLabel}
            />
            <span>{c.label3}</span>
          </div>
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
