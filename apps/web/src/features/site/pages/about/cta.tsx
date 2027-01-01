import { Fragment } from "react";
import type { AboutContent } from "@content/pages/about";
import { PlainActionParts } from "@/features/site/action-parts";

export function CtaSection({ c }: { c: AboutContent["cta"] }) {
  return (
    <section className="cta" id="cta">
      <div className="container">
        <h2 className="reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="reveal">{c.text}</p>
        <div className="reveal">
          {c.links.map((item, i) => (
            <Fragment key={i}>
              <a
                className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
                href={item.href}
              >
                <PlainActionParts>{item.label}</PlainActionParts>
              </a>{" "}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
