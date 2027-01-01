import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import {
  articleHref,
  allArticles,
  dateText,
  findArticle,
  fullTitle,
  minutesText,
  mostRead,
  type Article,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { ForwardArrow, RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";

export function RankingSection({ c }: { c: ArticlesContent["ranking"] }) {
  const { newest, most } = c;
  const { counted, slugs } = mostRead();
  return (
    <section className="ar" id="most-viewed">
      <div className="container">
        <div className="ar-g">
          <div className="ar-c">
            <h2 data-fit="">
              {`${newest.title} `}
              <span className="hl">{newest.highlight}</span>
            </h2>
            {allArticles()
              .slice(0, 3)
              .map((article) => (
                <Row
                  key={article.slug}
                  article={article}
                  small={dateText(article)}
                />
              ))}
          </div>
          {!counted && isHidden("mostRead") ? null : (
            <div className="ar-c dk">
              <h2 data-fit="">
                {`${most.title} `}
                <span className="hl">{most.highlight}</span>
              </h2>
              {counted ? null : (
                <TemporaryLabel>{most.temporary}</TemporaryLabel>
              )}
              {slugs
                .slice(0, 3)
                .map(findArticle)
                .map((article, i) => (
                  <Row
                    key={article.slug}
                    article={article}
                    small={minutesText(article)}
                    rank={i + 1}
                  />
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Row({
  article,
  small,
  rank,
}: {
  article: Article;
  small: string;
  rank?: number;
}) {
  return (
    <a href={articleHref(article)}>
      <span className="ar-p">
        <Pic image={{ file: article.images.cover, alt: "" }} loading="lazy" />
        {rank ? (
          <i>
            <RouteStar className="st4" />
            <u>{rank}</u>
          </i>
        ) : null}
      </span>
      <span className="ar-b">
        <small>{small}</small>
        <b>{fullTitle(article)}</b>
      </span>
      <ForwardArrow width="22" height="22" />
    </a>
  );
}
