import {
  articleHref,
  findArticle,
  fullTitle,
  minutesText,
  topics,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { RouteStar } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

export function FeaturedSection({ c }: { c: ArticlesContent["featured"] }) {
  const article = findArticle(c.slug);
  return (
    <section className="af">
      <div className="container">
        <article className="af-c">
          <figure>
            <Pic image={c.image} loading="lazy" />
          </figure>
          <div>
            <span className="af-l">
              <RouteStar className="st4" />
              {c.label}
            </span>
            <h2>{fullTitle(article)}</h2>
            <p>{article.text}</p>
            <span className="af-m">
              <Icon name="clock" />
              {minutesText(article)}
              <i />
              <Icon name={article.service.icon} />
              {topics[article.topics[0]]}
            </span>
            <a href={articleHref(article)} className="btn btn-primary">
              <PlainActionParts>{c.read}</PlainActionParts>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
