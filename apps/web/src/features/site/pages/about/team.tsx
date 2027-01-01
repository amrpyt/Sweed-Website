import { TemporaryLabel } from "@/features/site/temporary";
import { type CSSProperties } from "react";
import type { AboutContent } from "@content/pages/about";
import { team } from "@content/team";
import { BackArrow, ForwardArrow } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

const PORTRAIT = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center center",
} as const;

export function TeamSection({ c }: { c: AboutContent["team"] }) {
  return (
    <section id="team" style={{ background: "var(--white)" } as CSSProperties}>
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead reveal">{c.text}</p>
        <div className="swiper team-swiper" {...swipe} style={{ marginTop: "40px" }}>
          <div className="swiper-wrapper">
            {team().map((item, i) => {
              return (
                <div key={i} className="swiper-slide">
                  <div className="member">
                    <div
                      className={i === 0 ? "photo" : "photo ph"}
                      data-sweed-portrait-ready={i === 0 ? "true" : undefined}
                      style={i === 0 ? { overflow: "hidden" } : undefined}
                    >
                      <Pic
                        image={item.image}
                        loading={i === 0 ? "eager" : "lazy"}
                        style={i === 0 ? PORTRAIT : undefined}
                      />
                      {item.pending ? (
                        <TemporaryLabel>{item.pending}</TemporaryLabel>
                      ) : null}
                    </div>
                    <div className="info">
                      <b>{item.name}</b>
                      <i>{item.role}</i>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="swiper-nav">
          <button id="teamPrev" aria-label={c.ariaLabel}>
            <BackArrow width="22" height="22" />
          </button>{" "}
          <button id="teamNext" aria-label={c.ariaLabel2}>
            <ForwardArrow width="22" height="22" />
          </button>
        </div>
      </div>
    </section>
  );
}
