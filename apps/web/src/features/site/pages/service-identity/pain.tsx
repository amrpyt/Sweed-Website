import type { CSSProperties } from "react";
import type { IdentityContent } from "@content/pages/service-identity";
import { RouteStar } from "@/features/site/art";
import { SectionTitle } from "@/features/site/pages/service/title";
import { MEET_SCENES } from "./scenes";
import { Cue } from "@/features/site/cue";

export function PainSection({ c }: { c: IdentityContent["pain"] }) {
  /* نفس الأماكن مرتين، والفرق بينهم في الألوان والخطوط من CSS. */
  const side = (className: string) => (
    <div className={className}>
      {MEET_SCENES.map((Scene, i) => (
        <figure key={i} className={`k${i + 1}`}>
          <Scene />
          <figcaption>{c.places[i]}</figcaption>
        </figure>
      ))}
    </div>
  );
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="drag" />
        <div className="id-ba" style={{ "--p": "50%" } as CSSProperties}>
          {side("bf")}
          {side("af")}
          <input
            type="range"
            min="4"
            max="96"
            defaultValue="50"
            aria-label={c.compare}
          />
          <i aria-hidden="true">
            <RouteStar className="s4" />
          </i>
          <em className="l1">{c.after}</em>
          <em className="l2">{c.before}</em>
        </div>
        <p className="jb-s">
          <span className="tmp">{c.note}</span>
        </p>
      </div>
    </section>
  );
}
