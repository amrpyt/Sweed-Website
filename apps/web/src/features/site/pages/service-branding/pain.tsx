import type { BrandingContent } from "@content/pages/service-branding";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function PainSection({ c }: { c: BrandingContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="compare" />
        <div className="xsw" role="group" aria-label={c.compare}>
          <button type="button" className="on" data-j="0">
            {c.alone}
          </button>
          <button type="button" data-j="1">
            {c.together}
          </button>
        </div>
        <div className="jb" data-j="0">
          {c.voices.map((voice, i) => (
            <article key={voice.name} className={`v${i + 1}`}>
              <figure>
                <Pic image={voice.image} loading="lazy" />
              </figure>
              <span>
                <i>
                  <Icon name={voice.icon} />
                </i>
                {voice.name}
              </span>
              <b className="a">{voice.says}</b>
              <b className="b">{c.same}</b>
            </article>
          ))}
        </div>
        <p
          className="jb-n"
          aria-live="polite"
          data-words={JSON.stringify(c.points)}
        >
          {c.points[0]}
        </p>
        <p className="jb-s">
          <span className="tmp">{c.note}</span>
        </p>
      </div>
    </section>
  );
}
