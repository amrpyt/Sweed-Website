import type { HomeContent } from "@content/pages/home";
import { publicOnly } from "@content/approval";
import { logos } from "@content/logos";
import { pad2 } from "@/features/site/format";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

export function ClientsSection({ c }: { c: HomeContent["clients"] }) {
  const shown = publicOnly(logos);
  if (!shown.length) return null;
  return (
    <section
      className="home-client-logo-marquee-section__section"
      aria-labelledby="home-clients-title"
    >
      <div className="home-client-logo-marquee-section__heading">
        <span>{c.label}</span>
        <h2 id="home-clients-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div
        className="home-client-logo-marquee-section__marquee"
        aria-label={c.ariaLabel}
      >
        <div className="home-client-logo-marquee-section__track" {...swipe}>
          {Array.from({ length: 2 }, (_, i) => (
            <div
              key={i}
              className="home-client-logo-marquee-section__group"
              aria-hidden={i === 0 ? "false" : "true"}
            >
              {shown.map((logo, j) => (
                <span
                  key={j}
                  className="home-client-logo-marquee-section__logo"
                >
                  {logo.image ? (
                    <Pic
                      image={{ file: logo.image, alt: logo.name }}
                      sizes="160px"
                      style={{ maxHeight: 48, width: "auto" }}
                    />
                  ) : (
                    <>
                      <i aria-hidden="true">{pad2(j + 1)}</i>
                      {logo.name}
                    </>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
