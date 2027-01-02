import type { OffersContent } from "@content/pages/offers";
import { Cue } from "@/features/site/cue";

export function FaqSection({ c }: { c: OffersContent["faq"] }) {
  return (
    <section className="fq" id="faq">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <Cue say="ask" />
        <div className="fq-g">
          {c.entries.map((item, i) => (
            <details key={i} open={i === 0} name="fq">
              <summary>
                {item.summary}
                <i />
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
