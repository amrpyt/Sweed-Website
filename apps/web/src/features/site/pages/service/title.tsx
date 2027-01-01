import { ChevronIcon } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import type { Title, Top } from "./types";

/** عنوان السكشن في صفحات الخدمات. */
export function SectionTitle({ c }: { c: Title }) {
  return (
    <div className="container">
      <span className="eyebrow">{c.label}</span>
      <h2 className="sec-title">
        {`${c.title} `}
        <span className="hl">{c.highlight}</span>
      </h2>
      {c.text ? <p className="sec-lead">{c.text}</p> : null}
    </div>
  );
}

/** أول الصفحة: مكانك في الموقع، والعنوان، والزرارين. */
export function ServiceTop({ c }: { c: Top }) {
  return (
    <div className="xh-t">
      <nav className="crumb" aria-label={c.ariaLabel}>
        <a href="/">{c.link}</a>
        <ChevronIcon width="15" height="15" />
        <a href="/services">{c.link2}</a>
        <ChevronIcon width="15" height="15" />
        <b>{c.strong}</b>
      </nav>
      <h1 data-fit="">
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
  );
}
