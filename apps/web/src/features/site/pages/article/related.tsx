import { isHidden } from "@content/temporary";
import { TemporaryLabel } from "@/features/site/temporary";
import {
  articleHref,
  findArticle,
  fullTitle,
  minutesText,
  mostRead,
  nextArticle,
  suggested,
  topics,
  type Article,
} from "@content/articles";
import { articlePage } from "@content/pages/article";
import { PlainActionParts } from "@/features/site/action-parts";
import { ForwardArrow, RouteStar } from "@/features/site/art";
import { Pic } from "@/features/site/pic";
import { RelatedStars } from "./art";

const c = articlePage.related;

export function RelatedSection({ article }: { article: Article }) {
  const next = nextArticle(article);
  const { similar, interest } = suggested(article);
  const { counted, slugs } = mostRead();
  const most = slugs
    .filter((slug) => slug !== article.slug)
    .slice(0, 3)
    .map(findArticle);
  return (
    <section className="rx" id="related-articles">
      <RelatedStars className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="container">
        <a className="rx-n" href={articleHref(next)}>
          <figure>
            <Pic image={{ file: next.images.next, alt: "" }} loading="lazy" />
          </figure>
          <div>
            <small>{`${topics[next.topics[0]]}، ${minutesText(next)}`}</small>
            <b>{fullTitle(next)}</b>
            <em>{next.text}</em>
            <u>
              {c.read}
              <ForwardArrow width="22" height="22" />
            </u>
          </div>
        </a>
        <div className="rx-3" id="most-viewed">
          <Cards title={c.similar} slugs={similar} />
          <Cards title={c.interest} slugs={interest} />
          {!counted && isHidden("mostRead") ? null : (
            <div className="dk">
              <h3>{c.most}</h3>
              {counted ? null : <TemporaryLabel>{c.temporary}</TemporaryLabel>}
              {most.map((item, i) => (
                <a key={item.slug} href={articleHref(item)}>
                  <i>
                    <RouteStar className="st4" />
                    <u>{i + 1}</u>
                  </i>
                  <b>{fullTitle(item)}</b>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="rx-b">
          <a href="/articles" className="btn btn-ghost">
            <PlainActionParts>{c.all}</PlainActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}

function Cards({ title, slugs }: { title: string; slugs: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      {slugs.map(findArticle).map((item) => (
        <a key={item.slug} href={articleHref(item)}>
          <figure>
            <Pic image={{ file: item.images.card, alt: "" }} loading="lazy" />
          </figure>
          <span>
            <small>{minutesText(item)}</small>
            <b>{fullTitle(item)}</b>
          </span>
        </a>
      ))}
    </div>
  );
}
