import type { DigitalMarketingContent } from "@content/pages/service-digital-marketing";
import { RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function PainSection({ c }: { c: DigitalMarketingContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="answer" />
        <div className="mk-q">
          {c.cards.map((item, i) => (
            <article key={i}>
              <figure>
                <Pic image={item.image} loading="lazy" />
                <RouteStar className="s4" />
              </figure>
              <h3>{item.title}</h3>
              <div role="group" aria-label={item.ariaLabel}>
                {c.buttons.map((sub, j) => (
                  <button key={j} type="button" data-a={j * -1 + 1}>
                    {sub}
                  </button>
                ))}
              </div>
            </article>
          ))}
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
