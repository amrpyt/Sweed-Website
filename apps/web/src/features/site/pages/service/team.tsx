import { RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import type { Team } from "./types";

export function TeamSection({ c }: { c: Team }) {
  return (
    <section className="xw xw-l" id="x-team">
      <div className="container">
        <div className="xw-g">
          <figure>
            <Pic image={c.image} loading="lazy" />
            <figcaption>
              <RouteStar className="s4" />
              {c.caption}
            </figcaption>
          </figure>
          <div>
            <h2 data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            <ul className="xw-f">
              {c.items.map((item, i) => (
                <li key={i}>
                  <b>{item.strong}</b>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ol className="xw-s">
          {c.steps.map((item, i) => (
            <li key={i}>
              <i>{i + 1}</i>
              <b>{item.strong}</b>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="xw-o">
          <span>{c.label}</span>
          {c.tools.map((item, i) => (
            <b key={i}>{item}</b>
          ))}
        </div>
      </div>
    </section>
  );
}
