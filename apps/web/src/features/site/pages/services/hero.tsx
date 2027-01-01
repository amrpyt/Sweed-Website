import type { ServicesContent } from "@content/pages/services";
import { ChevronIcon, SkRose2 } from "@/features/site/art";
import { SiteStars, VdO } from "@/features/site/pages/services/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Cue } from "@/features/site/cue";

const buttonsLook = [
  { left: "79.3%", top: "20.7%", k: "biz", icon: "growth" },
  { left: "91.5%", top: "50.0%", k: "brand", icon: "rocket" },
  { left: "79.3%", top: "79.3%", k: "ident", icon: "eye" },
  { left: "50.0%", top: "91.5%", k: "mkt", icon: "megaphone" },
  { left: "20.7%", top: "79.3%", k: "film", icon: "camera" },
  { left: "8.5%", top: "50.0%", k: "ads", icon: "billboard" },
  { left: "20.7%", top: "20.7%", k: "code", icon: "gear" },
];

export function HeroSection({ c }: { c: ServicesContent["hero"] }) {
  return (
    <section className="vh" id="services-hero">
      <SiteStars className="sk-stars " />
      <div className="container">
        <div className="vh-t">
          <nav className="crumb" aria-label={c.ariaLabel}>
            <a href="/">{c.link}</a>
            <ChevronIcon width="15" height="15" />
            <b>{c.strong}</b>
          </nav>
          <span className="eyebrow">{c.label}</span>
          <h1 data-fit="" suppressHydrationWarning>
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h1>
          <p>{c.text}</p>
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
        <div className="vh-d">
          <Cue say="open" />
          <div className="vd" role="group" aria-label={c.ariaLabel2}>
            <VdO className="vd-o" />
            <SkRose2 className="sk-rose vd-r" />
            <button
              type="button"
              style={{ left: "50.0%", top: "8.5%" }}
              data-i="0"
              data-k="diag"
              data-n={c.dataN}
              data-h={c.dataH}
              className="on"
            >
              <i>
                <Icon name="beam" />
              </i>
              <span>{c.label2}</span>
            </button>
            {c.buttons.map((item, i) => {
              const look = buttonsLook[i % buttonsLook.length];
              return (
                <button
                  key={i}
                  type="button"
                  style={{ left: look.left, top: look.top }}
                  data-i={i + 1}
                  data-k={look.k}
                  data-n={item.dataN}
                  data-h={item.dataH}
                >
                  <i>
                    <Icon name={look.icon} />
                  </i>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="vd-c" aria-live="polite">
            <span>
              <b>{c.strong2}</b>
              <em>{c.em}</em>
            </span>
            <button type="button" className="btn btn-primary" data-dial="">
              <PlainActionParts>{c.label3}</PlainActionParts>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
