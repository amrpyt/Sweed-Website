import type { IdentityContent } from "@content/pages/service-identity";
import { Pic } from "@/features/site/pic";
import { Swl } from "@/features/site/pages/service/art";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function RuleSection({ c }: { c: IdentityContent["rule"] }) {
  return (
    <section className="xg id-q" id="x-rule">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="answer" />
        <div className="id-qg">
          {c.cases.map((item, i) => (
            <button key={i} type="button" className={`g${i + 1}`}>
              <span className="v">
                <Pic image={item.image} loading="lazy" />
                <Swl className="swl" />
              </span>
              <b>{item.title}</b>
              <span className="h">{c.ask}</span>
              <span className={item.right ? "r y" : "r"}>
                <strong>{item.right ? c.right : c.wrong}</strong>
                {item.why}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
