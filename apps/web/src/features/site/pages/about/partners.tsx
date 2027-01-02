import type { AboutContent } from "@content/pages/about";
import { publicOnly } from "@content/approval";
import { logos } from "@content/logos";
import { pad2 } from "@/features/site/format";
import { swipe } from "@/features/site/swipe";

export function PartnersSection({ c }: { c: AboutContent["partners"] }) {
  const shown = publicOnly(logos).slice(0, 12);
  if (!shown.length) return null;
  return (
    <section className="partners" id="partners">
      <div className="container">
        <div className="sweed-home-clients-heading">
          <span className="eyebrow reveal">{c.label}</span>
          <h2 className="sec-title reveal" data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
        </div>
        <div
          className="mq mq-logo"
          {...swipe}
          id="logoCloud"
          aria-label={c.ariaLabel}
        >
          <div className="mq-t">
            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={i}
                className="mq-g"
                aria-hidden={i === 0 ? undefined : "true"}
              >
                {shown.map((logo, j) => (
                  <span key={j} className="plogo">
                    <i aria-hidden="true">{pad2(j + 1)}</i>
                    <span>{logo.name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
