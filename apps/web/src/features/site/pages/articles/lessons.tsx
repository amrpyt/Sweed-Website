import {
  articleHref,
  findArticle,
  fullTitle,
  minutesText,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { RouteStar } from "@/features/site/art";
import { AtW } from "@/features/site/pages/articles/art";
import { Pic } from "@/features/site/pic";

export function LessonsSection({ c }: { c: ArticlesContent["lessons"] }) {
  return (
    <section className="at" id="field-lessons">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="at-g">
          <AtW className="at-w" />
          {c.links.map(({ slug, image }, i) => {
            const article = findArticle(slug);
            return (
              <a key={slug} className="at-c" href={articleHref(article)}>
                <Pic image={image} loading="lazy" />
                <span className="at-n">
                  <RouteStar className="st4" />
                  <b>{i + 1}</b>
                </span>
                <span className="at-b">
                  <small>{minutesText(article)}</small>
                  <b>{fullTitle(article)}</b>
                  <em>{article.text}</em>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
