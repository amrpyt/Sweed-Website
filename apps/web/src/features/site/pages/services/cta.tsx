import type { ServicesContent } from "@content/pages/services";
import { ServicesStars5, SkRose5 } from "@/features/site/pages/services/art";
import { PlainActionParts } from "@/features/site/action-parts";

export function CtaSection({ c }: { c: ServicesContent["cta"] }) {
  return (
    <section className="vz" id="services-cta">
      <div className="container">
        <div className="vz-c">
          <ServicesStars5 className="sk-stars " />
          <SkRose5 className="sk-rose vz-d" />
          <div>
            <h2>
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            <div className="btns">
              {c.links.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
                  target={i === 0 ? undefined : "_blank"}
                  rel={i === 0 ? undefined : "noreferrer"}
                >
                  <PlainActionParts>{item.label}</PlainActionParts>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
