import type { DiagnosisContent } from "@content/pages/service-diagnosis";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function CoreSection({ c }: { c: DiagnosisContent["core"] }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="open" />
        <div className="dg-c">
          {c.stops.map((stop, i) => (
            <article key={i} className={i === 0 ? "on" : ""} tabIndex={0}>
              <figure>
                <Pic image={stop.image} loading="lazy" />
              </figure>
              <i className="gi">
                <Icon name={stop.icon} />
              </i>
              <span className="no">{i + 1}</span>
              <h3>{stop.title}</h3>
              <div>
                <p className="q">{stop.ask}</p>
                <p>{stop.why}</p>
                <p className="ex">
                  <small>{c.example}</small>
                  {stop.example}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
