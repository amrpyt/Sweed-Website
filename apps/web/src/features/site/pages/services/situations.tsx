import type { ServicesContent } from "@content/pages/services";
import { RouteStar } from "@/features/site/art";
import { ServicesStars3 } from "@/features/site/pages/services/art";
import { Pic } from "@/features/site/pic";
import { SwipeCue } from "@/features/site/cue";

export function SituationsSection({ c }: { c: ServicesContent["situations"] }) {
  return (
    <section className="vs" id="situations">
      <ServicesStars3 className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="vs-g">
          {c.cards.map((item, i) => (
            <article key={i}>
              <figure>
                <Pic image={item.image} loading="lazy" />
              </figure>
              <h3>{item.title}</h3>
              <div className="vs-l">
                <a href={item.href}>
                  <RouteStar className="st4" />
                  <span>{item.label}</span>
                </a>
                <i />
                <a href={item.href2}>
                  <RouteStar className="st4" />
                  <span>{item.label2}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <SwipeCue total={c.cards.length} until={860} />
      </div>
    </section>
  );
}
