import { type CSSProperties } from "react";
import type { MediaContent } from "@content/pages/service-media";
import {
  MediaStars3,
  MediaStars4,
} from "@/features/site/pages/service-media/art";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

export function GradeSection({ c }: { c: MediaContent["grade"] }) {
  return (
    <section className="xw fl-g" id="x-grade">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <MediaStars3 className="sk-stars xn xn-w " />
      <MediaStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <div>
          <h2 data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p>{c.text}</p>
          <div className="lv">
            <span>{c.label}</span>
            <i style={{ "--l": "86%" } as CSSProperties} />
            <span>{c.label2}</span>
            <i style={{ "--l": "70%" } as CSSProperties} />
            <span>{c.label3}</span>
            <i style={{ "--l": "78%" } as CSSProperties} />
          </div>
          <Cue say="drag" start of=".fl-b" />
        </div>
        <div className="fl-b" style={{ "--p": "50%" } as CSSProperties}>
          <div className="a">
            <Pic image={c.image2} loading="lazy" />
          </div>
          <div className="b">
            <Pic image={c.image3} loading="lazy" />
          </div>
          <u />
          <em className="l1">{c.em}</em>
          <em className="l2">{c.em2}</em>
          <input
            type="range"
            min="4"
            max="96"
            defaultValue="50"
            aria-label={c.ariaLabel}
          />
        </div>
      </div>
    </section>
  );
}
