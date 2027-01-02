import { ForwardArrow, SkNorth } from "@/features/site/art";
import { EndStars, EndStarsPhone } from "@/features/site/pages/service/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import type { End } from "./types";

export function EndSection({ c }: { c: End }) {
  return (
    <section className="xe" id="x-end">
      <div className="container">
        <div className="xe-c">
          <EndStars className="sk-stars xn xn-w " />
          <EndStarsPhone className="sk-stars xn xn-m " />
          <figure aria-hidden="true">
            <Pic image={c.image} loading="lazy" />
          </figure>
          <SkNorth uid="end-north" className="sk-north xe-n" />
          <div className="xe-t">
            <h2 data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
            <div className="btns">
              {c.links.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
                  target={i === 0 ? undefined : "_blank"}
                  rel={i === 0 ? undefined : "noreferrer"}
                >
                  <PlainActionParts>{item.label}</PlainActionParts>
                </a>
              ))}
            </div>
          </div>
          <a className="xe-x" href={c.next.href}>
            <i>
              <Icon name={c.next.icon} />
            </i>
            <span>
              <small>{c.next.small}</small>
              <b>{c.next.strong}</b>
            </span>
            <ForwardArrow width="22" height="22" />
          </a>
        </div>
      </div>
    </section>
  );
}
