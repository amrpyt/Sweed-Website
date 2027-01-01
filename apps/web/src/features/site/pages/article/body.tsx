import { launched } from "@content/approval";
import type { ReactNode } from "react";
import {
  fullTitle,
  type Article,
  type ArticleSection,
} from "@content/articles";
import { articlePage as c } from "@content/pages/article";
import { siteConfig } from "@/content/site";
import { RouteStar, SkNorth, SkRose3 } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { DownIcon } from "./art";
import { ArticleBlock } from "./block";
import { Cue } from "@/features/site/cue";

export function BodySection({ article }: { article: Article }) {
  return (
    <ReadingBody
      sections={article.sections}
      closed
      long={article.full !== null && article.full !== "short"}
      top={
        article.full === "short" ? null : article.full ? (
          <Ways time={article.full} />
        ) : (
          <Unfinished {...c.unfinished} />
        )
      }
      conclusion={article.conclusion}
    >
      <Share article={article} />
    </ReadingBody>
  );
}

/** سطر صغير فوق الكلام بيقول إن فيه حاجة لسه ما خلصتش. */
export function Unfinished({ label, text }: { label: string; text: string }) {
  if (launched()) return null;
  return (
    <p className="rtmp">
      <span className="tmp">{label}</span>
      {text}
    </p>
  );
}

type ReadingBodyProps = {
  sections: ArticleSection[];
  /** التفاصيل مقفولة وبتفتح بزرار. */
  closed?: boolean;
  long?: boolean;
  top?: ReactNode;
  conclusion: string;
  /** عنوان الفهرس. */
  inside?: string;
  children?: ReactNode;
};

/** جسم القراية: الفهرس والبوصلة والأجزاء بالترقيم والخلاصة. */
export function ReadingBody({
  sections,
  closed = false,
  long = false,
  top,
  conclusion,
  inside = c.inside,
  children,
}: ReadingBodyProps) {
  return (
    <div className={closed ? "rd short" : "rd"} data-long={long ? "1" : "0"}>
      <div className="rbar" aria-hidden="true">
        <i>
          <RouteStar className="st4" />
        </i>
      </div>
      <div className="container">
        <div className="rgr">
          <Inside sections={sections} label={inside} />
          <article className="ra">
            {top}
            {sections.map((section, i) => (
              <Section key={section.id} section={section} number={i + 1} />
            ))}
            <div className="rz">
              <SkNorth uid="article-end" className="sk-north rzd" />
              <div>
                <span className="eyebrow">{c.conclusion}</span>
                <p>{conclusion}</p>
              </div>
            </div>
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}

function Inside({
  sections,
  label,
}: {
  sections: ArticleSection[];
  label: string;
}) {
  return (
    <aside className="rs1">
      <div className="rs2">
        <div className="rco">
          <SkRose3 className="sk-rose rcr" />
          <b>
            <span id="rdP">0</span>
            {"%"}
          </b>
        </div>
        <nav aria-label={label}>
          <b>{label}</b>
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <RouteStar className="st4" />
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </aside>
  );
}

function Ways({ time }: { time: Exclude<Article["full"], "short" | null> }) {
  const { label, short, full } = c.ways;
  return (
    <>
      <Cue say="choose" />
      <div className="rg2" role="group" aria-label={label}>
        <button type="button" className="on" data-m="short">
          <Icon name="clock" />
          <span>
            <b>{short}</b>
            <small>{time.short}</small>
          </span>
        </button>
        <button type="button" data-m="full">
          <Icon name="book" />
          <span>
            <b>{full}</b>
            <small>{time.whole}</small>
          </span>
        </button>
      </div>
    </>
  );
}

function Section({
  section,
  number,
}: {
  section: ArticleSection;
  number: number;
}) {
  return (
    <section id={section.id} data-r="">
      <div className="rn">
        <RouteStar className="st4" />
        <b>{number}</b>
      </div>
      <h2>{section.title}</h2>
      <p className="rs">{section.summary}</p>
      <div className="rb">
        {section.details.map((block, i) => (
          <ArticleBlock key={i} block={block} />
        ))}
      </div>
      {section.image ? (
        <figure className="ri">
          <Pic image={{ file: section.image, alt: "" }} loading="lazy" />
        </figure>
      ) : null}
      {section.details.length ? (
        <button
          type="button"
          className="rm"
          aria-expanded="false"
          data-words={JSON.stringify([c.more, c.less])}
        >
          <span>{c.more}</span>
          <DownIcon width="20" height="20" />
        </button>
      ) : null}
    </section>
  );
}

function Share({ article }: { article: Article }) {
  const url = new URL(`/articles/${article.slug}`, siteConfig.url).href;
  const message = encodeURIComponent(`${fullTitle(article)} ${url}`);
  return (
    <div className="rsh">
      <b>{c.share.title}</b>
      <div>
        <a
          href={`https://wa.me/?text=${message}`}
          target="_blank"
          rel="noreferrer"
          aria-label={c.share.whatsapp}
        >
          <i className="fab fa-whatsapp" aria-hidden="true" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={c.share.linkedin}
        >
          <i className="fab fa-linkedin-in" aria-hidden="true" />
        </a>
        <button
          type="button"
          id="rdCopy"
          data-u={url}
          data-done={c.share.copied}
        >
          {c.share.copy}
        </button>
      </div>
    </div>
  );
}
