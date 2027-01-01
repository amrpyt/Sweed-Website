import type { ServicesContent } from "@content/pages/services";
import { videos } from "@content/videos";
import { PlaySolid } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

export function FilmCard({ c }: { c: ServicesContent["filmCard"] }) {
  return (
    <div className="wv w6" data-f="tall">
      <div className="w6-s">
        <div className="w6-f">
          <Pic image={c.image} loading="lazy" />
          <i className="k1" />
          <i className="k2" />
          <button
            type="button"
            className="play"
            data-video={videos.services}
            aria-label={c.ariaLabel}
          >
            <PlaySolid width="28" height="28" />
          </button>
        </div>
      </div>
      <Cue say="compare" />
      <div className="wsw" role="group" aria-label={c.ariaLabel2}>
        <button type="button" className="on" data-f="tall">
          <i className="z1" />
          {c.button}
        </button>
        {c.buttons.map((item, i) => (
          <button key={i} type="button" data-f={i === 0 ? "wide" : "box"}>
            <i className={`z${i + 2}`} />
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
