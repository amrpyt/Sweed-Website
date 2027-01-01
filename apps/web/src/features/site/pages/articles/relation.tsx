import {
  articleHref,
  articles,
  fullTitle,
  minutesWord,
  topics,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { BackArrow, ForwardArrow } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";

const byTime = articles.toSorted((a, b) => a.minutes - b.minutes);

export function RelationSection({ c }: { c: ArticlesContent["relation"] }) {
  return (
    <section className="aw" id="article-relationship">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="sl" id="arTime">
        <div className="sl-stage">
          <div className="sl-projectsViewport">
            <div className="sl-track">
              {byTime.map((article) => (
                <article key={article.slug} className="aw-c">
                  <a href={articleHref(article)}>
                    <Pic
                      image={{ file: article.images.next, alt: "" }}
                      loading="lazy"
                    />
                    <span className="aw-n">
                      <b>{article.minutes}</b>
                      {minutesWord}
                    </span>
                    <span className="aw-b">
                      <small>{topics[article.topics[0]]}</small>
                      <b>{fullTitle(article)}</b>
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="car-row">
          <button type="button" aria-label={c.previous}>
            <BackArrow width="22" height="22" />
          </button>
          <a href="#latest" className="btn btn-primary">
            <PlainActionParts>{c.all}</PlainActionParts>
          </a>
          <button type="button" aria-label={c.next}>
            <ForwardArrow width="22" height="22" />
          </button>
        </div>
      </div>
    </section>
  );
}
