import { TemporaryLabel } from "@/features/site/temporary";
import { isHidden } from "@content/temporary";
import { PlainActionParts } from "@/features/site/action-parts";
import { Cue } from "@/features/site/cue";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "./title";
import type { Work } from "./types";

const LAYOUTS = {
  /** صور مايلة جنب بعض. */
  tilt: "container xk-tilt",
  /** صور بتفتح زي المروحة. */
  fan: "container xk-fan",
  /** شريط بيتحرك لوحده. */
  strip: "xk-strip",
  film: "xk-strip fl-s",
};

export function WorkSection({
  c,
  layout,
}: {
  c: Work;
  layout: keyof typeof LAYOUTS;
}) {
  if (c.pending && isHidden("serviceWork")) return null;
  const moving = layout === "strip" || layout === "film";
  const figures = (copy = false) =>
    c.figures.map((item, i) => (
      <figure
        key={`${copy}${i}`}
        tabIndex={copy ? undefined : 0}
        aria-hidden={copy || undefined}
      >
        <Pic image={item.image} loading="lazy" />
        <figcaption>{item.caption}</figcaption>
      </figure>
    ));
  return (
    <section className="xk" id="x-work">
      <SectionTitle c={c} />
      {layout === "fan" ? <Cue say="open" of=".xk-fan" /> : null}
      <div className={LAYOUTS[layout]}>
        {moving ? (
          <div>
            {figures()}
            {figures(true)}
          </div>
        ) : (
          figures()
        )}
      </div>
      <div className="xk-b">
        {c.pending ? <TemporaryLabel>{c.pending}</TemporaryLabel> : null}
        <a href="/portfolio" className="btn btn-ghost">
          <PlainActionParts>{c.more}</PlainActionParts>
        </a>
      </div>
    </section>
  );
}
