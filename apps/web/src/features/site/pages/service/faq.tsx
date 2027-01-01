import { SectionTitle } from "./title";
import type { Faq } from "./types";
import { Cue } from "@/features/site/cue";

export function FaqSection({ c, id = "x-faq" }: { c: Faq; id?: string }) {
  return (
    <section className="xq" id={id}>
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="ask" />
        <div className="xq-l">
          {c.entries.map((item, i) => (
            <details key={i} name={id} open={i === 0}>
              <summary>
                {item.summary}
                <i aria-hidden="true" />
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
