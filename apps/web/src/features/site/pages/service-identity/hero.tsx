import type { CSSProperties } from "react";
import { unrecorded } from "@/features/analytics/private";
import { PlainActionParts } from "@/features/site/action-parts";
import { ChevronIcon } from "@/features/site/art";
import type { IdentityContent } from "@content/pages/service-identity";
import { IdentityStars, IdentityStars2 } from "./art";
import { drawnPhoto } from "@/features/site/photo";
import { SHAPES, TRY_SCENES } from "./scenes";
import { Cue } from "@/features/site/cue";

export function HeroSection({ c }: { c: IdentityContent["hero"] }) {
  return (
    <section className="xh xh-ident " id="service-hero">
      <link
        rel="preload"
        as="image"
        href={drawnPhoto("service-identity-01")}
        fetchPriority="high"
      />
      <IdentityStars className="sk-stars xn xn-w " />
      <IdentityStars2 className="sk-stars xn xn-m " />
      <div className="xh-ph id-s">
        {TRY_SCENES.map((Scene, i) => (
          <div key={i} className={i === 0 ? "on" : ""}>
            <Scene />
          </div>
        ))}
      </div>
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <div className="xh-t">
          <nav className="crumb" aria-label={c.ariaLabel}>
            <a href="/">{c.link}</a>
            <ChevronIcon width="15" height="15" />
            <a href="/services">{c.link2}</a>
            <ChevronIcon width="15" height="15" />
            <b>{c.strong}</b>
          </nav>
          <h1 data-fit="" suppressHydrationWarning>
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h1>
          <p>{c.text}</p>
          <div className="id-t" {...unrecorded}>
            <label>
              <span>{c.nameLabel}</span>
              <input
                type="text"
                maxLength={12}
                defaultValue={c.name}
                data-empty={c.empty}
                autoComplete="off"
              />
            </label>
            <Cue say="color" start />
            <div className="id-pl" role="group" aria-label={c.colors}>
              {c.palettes.map(({ a, b, label }, i) => (
                <button
                  key={label}
                  type="button"
                  className={i === 0 ? "on" : ""}
                  data-a={a}
                  data-b={b}
                  aria-label={label}
                  style={{ "--a": a, "--b": b } as CSSProperties}
                />
              ))}
            </div>
            <div className="id-mk" role="group" aria-label={c.shapes}>
              {SHAPES.map((shape, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === 0 ? "on" : ""}
                  aria-label={c.shapeNames[i]}
                >
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    {shape}
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className="btns">
            {c.links.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
              >
                <PlainActionParts>{item.label}</PlainActionParts>
              </a>
            ))}
          </div>
        </div>
        <div className="xh-a">
          <Cue say="compare" />
          <div className="id-tb" role="group" aria-label={c.places}>
            {c.placeNames.map((name, i) => (
              <button
                key={name}
                type="button"
                className={i === 0 ? "on" : ""}
                aria-pressed={i === 0}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
