import { ChevronIcon } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { articlePage } from "@content/pages/article";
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

type Link = { href: string; label: string };

/** أول الصفحة: مكانك في الموقع، والعنوان، والزرارين. */
export function ServiceTop({ c }: { c: Top }) {
  return (
    <PlainTop
      name={c.strong}
      parent={{ href: "/services", label: c.link2 }}
      title={[c.title, c.highlight]}
      text={c.text}
      links={c.links}
    />
  );
}

export function PlainTop({
  name,
  parent,
  title,
  text,
  links,
}: {
  name: string;
  parent?: Link;
  title: readonly [string, string];
  text: string;
  links: Link[];
}) {
  return (
    <div className="xh-t">
      <nav className="crumb" aria-label={articlePage.place}>
        <a href="/">{articlePage.home}</a>
        <ChevronIcon width="15" height="15" />
        {parent ? (
          <>
            <a href={parent.href}>{parent.label}</a>
            <ChevronIcon width="15" height="15" />
          </>
        ) : null}
        <b>{name}</b>
      </nav>
      <h1 data-fit="" suppressHydrationWarning>
        {`${title[0]} `}
        <span className="hl">{title[1]}</span>
      </h1>
      <p>{text}</p>
      <div className="btns">
        {links.map((item, i) => (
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
