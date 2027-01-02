import type { PortfolioContent } from "@content/pages/portfolio";
import { PlainActionParts } from "@/features/site/action-parts";

export function ContactSection({ c }: { c: PortfolioContent["contact"] }) {
  return (
    <section className="portfolio-contact-actions">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p>{c.text}</p>
        <div>
          {c.links.map((item, i) => (
            <a
              key={i}
              className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
              href={item.href}
            >
              <PlainActionParts>{item.label}</PlainActionParts>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
