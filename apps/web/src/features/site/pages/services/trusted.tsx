import { TemporaryLabel } from "@/features/site/temporary";
import type { ServicesContent } from "@content/pages/services";
import { publicOnly } from "@content/approval";
import { logos } from "@content/logos";
import { RouteStar } from "@/features/site/art";
import { swipe } from "@/features/site/swipe";

export function TrustedSection({ c }: { c: ServicesContent["trusted"] }) {
  const shown = publicOnly(logos).slice(0, 8);
  if (!shown.length) return null;
  return (
    <section className="vr" id="trusted">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="vr-m" {...swipe} aria-label={c.ariaLabel}>
        <div>
          {[...shown, ...shown].map((logo, i) => (
            <span key={i}>
              <RouteStar className="st4" />
              {logo.image ? logo.name : `${c.logo} ${(i % shown.length) + 1}`}
            </span>
          ))}
        </div>
      </div>
      <p className="vg-t">
        <TemporaryLabel>{c.label2}</TemporaryLabel>
      </p>
    </section>
  );
}
