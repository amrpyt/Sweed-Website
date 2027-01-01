import { RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import type { Team } from "./types";

/** الفريق والأرقام. الخطوات والأدوات لسه مكتوبة في المحتوى ومش بتظهر، عشان الصفحة تقصر. */
export function TeamSection({ c }: { c: Team }) {
  return (
    <section className="xw xw-l" id="x-team">
      <div className="container">
        <div className="xw-g">
          <figure>
            <Pic image={c.image} loading="lazy" />
            {c.caption ? (
              <figcaption>
                <RouteStar className="s4" />
                {c.caption}
              </figcaption>
            ) : null}
          </figure>
          <div>
            <h2 data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            {c.items.length ? (
              <ul className="xw-f">
                {c.items.map((item, i) => (
                  <li key={i}>
                    <b>{item.strong}</b>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
