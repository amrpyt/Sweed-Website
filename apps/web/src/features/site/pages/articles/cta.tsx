import type { ArticlesContent } from "@content/pages/articles";
import { SkNorth } from "@/features/site/art";
import { ArticlesStars4 } from "@/features/site/pages/articles/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";

export function CtaSection({ c }: { c: ArticlesContent["cta"] }) {
  return (
    <section className="az" id="articles-cta">
      <div className="container">
        <div className="az-c">
          <figure>
            <Pic image={c.image} loading="lazy" />
          </figure>
          <ArticlesStars4 className="sk-stars " />
          <SkNorth uid="articles-cta" className="sk-north azn" />
          <div>
            <span className="eyebrow">{c.label}</span>
            <h2 data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            <div className="btns">
              {c.links.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className={
                    i === 0 ? "btn btn-primary" : "btn btn-ghost light"
                  }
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
