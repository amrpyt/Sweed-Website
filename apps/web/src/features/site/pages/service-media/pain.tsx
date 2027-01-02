import type { MediaContent } from "@content/pages/service-media";
import { ForwardArrow } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";

export function PainSection({ c }: { c: MediaContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <div className="fl-p">
          <article className="fl-r bad">
            <div className="sm">
              <Pic image={c.image} loading="lazy" />
              <div className="bar">
                <u />
              </div>
              <p className="on">{c.text2}</p>
              {c.paragraphs.map((item, i) => (
                <p key={i} className="">
                  {item}
                </p>
              ))}
              <span className="sw">{c.label2}</span>
            </div>
            <h3>{c.title2}</h3>
          </article>
          <div className="fl-m">
            <b dir="ltr">{c.strong}</b>
            <p aria-live="polite" data-words={JSON.stringify(c.after)}>
              {c.wait}
            </p>
            <button type="button">
              <ForwardArrow width="22" height="22" />
              <span>{c.label3}</span>
            </button>
          </div>
          <article className="fl-r good">
            <div className="sm">
              <Pic image={c.image2} loading="lazy" />
              <div className="bar">
                <u />
              </div>
              <p className="on">{c.text4}</p>
              {c.paragraphs2.map((item, i) => (
                <p key={i} className="">
                  {item}
                </p>
              ))}
              <span className="sw">{c.label4}</span>
            </div>
            <h3>{c.title3}</h3>
          </article>
        </div>
        <p className="jb-s">
          <span className="tmp">{c.label5}</span>
        </p>
      </div>
    </section>
  );
}
