import { RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import type { Band } from "./types";

export function BandSection({ c }: { c: Band }) {
  return (
    <section className="xm" aria-label={c.ariaLabel}>
      <div className="container">
        <div className="xm-c">
          <figure>
            <Pic image={c.image} loading="lazy" />
          </figure>
          <p>
            <RouteStar className="s4" />
            <b>{c.strong}</b>
          </p>
        </div>
      </div>
    </section>
  );
}
