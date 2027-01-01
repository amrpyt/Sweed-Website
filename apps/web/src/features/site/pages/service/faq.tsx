import { SectionTitle } from "./title";
import type { Faq } from "./types";

export function FaqSection({ c }: { c: Faq }) {
  return (
    <section className="xq" id="x-faq">
      <SectionTitle c={c} />
      <div className="container">
        <div className="xq-l">
          {c.entries.map((item, i) => (
            <details key={i} name="xq" open={i === 0}>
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
