import type { PortfolioContent } from "@content/pages/portfolio";
import { stats } from "@content/stats";
import { ChevronIcon } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";

export function HeroSection({ c }: { c: PortfolioContent["hero"] }) {
  return (
    <section className="w-hero" id="work-hero" style={{ paddingTop: "60px" }}>
      {c.blocks.map((item, i) => (
        <div key={i} className={`clip c${i + 1}`}>
          {item}
        </div>
      ))}
      <div className="inner">
        <div className="crumb">
          <span>{c.label}</span>
          <ChevronIcon width="15" height="15" />
          <b>{c.strong}</b>
        </div>
        <h1 id="heroTitle" className="reveal" data-fit="" suppressHydrationWarning>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h1>
        <p className="reveal">{c.text}</p>
        <div className="btns reveal">
          {c.links.map((item, i) => (
            <a
              key={i}
              className={i === 0 ? "btn btn-primary" : "btn btn-ghost light"}
              href={item.href}
            >
              <PlainActionParts>{item.label}</PlainActionParts>
            </a>
          ))}
        </div>
      </div>
      <div className="trust">
        <div className="container">
          {stats.map((stat) => (
            <div key={stat.label} className="t-item">
              <b data-count={stat.value} data-fmt={stat.sign}>
                {stat.sign === "+" ? `+${stat.value}` : `${stat.value}%`}
              </b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
