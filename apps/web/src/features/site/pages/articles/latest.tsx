import { type CSSProperties } from "react";
import {
  articleHref,
  allArticles,
  fullTitle,
  minutesWord,
  searchText,
  topics,
  type Article,
  type Topic,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { ForwardArrow, RouteStar } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { ArticlesArt, ArticlesStars2, CsL, SkRose4 } from "./art";

const countOf = (articles: readonly Article[], topic: string) =>
  articles.filter((article) => article.topics.includes(topic as Topic)).length;

export function LatestSection({ c }: { c: ArticlesContent["latest"] }) {
  const articles = allArticles();
  return (
    <section className="al" id="latest">
      <ArticlesStars2 className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="cs">
        <div className="cs-in" role="group" aria-label={c.topics}>
          <CsL className="cs-l" />
          <button type="button" className="on" data-t="all">
            <i>
              <RouteStar className="st4" />
            </i>
            {c.all}
            <small>{articles.length}</small>
          </button>
          {Object.entries(topics).map(([topic, name]) => (
            <button key={topic} type="button" data-t={topic}>
              <i>
                <RouteStar className="st4" />
              </i>
              {name}
              <small>{countOf(articles, topic) || c.soon}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="al-t">
          <span
            id="artN"
            aria-live="polite"
            data-words={JSON.stringify(c.count)}
          />
          <div role="group" aria-label={c.sort}>
            <button type="button" className="on" data-s="o">
              {c.newest}
            </button>
            <button type="button" data-s="m">
              {c.fastest}
            </button>
          </div>
        </div>
        <div className="al-g" id="artGrid">
          {articles.map((article, i) => (
            <Card
              key={article.slug}
              article={article}
              order={articles.length - i}
              read={c.read}
            />
          ))}
        </div>
        <div className="al-e" id="artEmpty" hidden>
          <SkRose4 className="sk-rose ale" />
          <h3 data-words={JSON.stringify(c.empty)} />
          <p>{c.emptyText}</p>
          <a
            href={c.askUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <PlainActionParts>{c.ask}</PlainActionParts>
          </a>
        </div>
        <div className="al-m">
          <button type="button" className="btn btn-ghost" id="artMore">
            <PlainActionParts>{c.more}</PlainActionParts>
          </button>
        </div>
      </div>
    </section>
  );
}

function Card({
  article,
  order,
  read,
}: {
  article: Article;
  order: number;
  read: string;
}) {
  const ring = { "--m": article.minutes * 10 } as CSSProperties;
  return (
    <article
      className="ac"
      data-c={article.topics.join(" ")}
      data-o={order}
      data-m={article.minutes}
      data-w={searchText(article)}
    >
      <a href={articleHref(article)}>
        <figure>
          <Pic image={{ file: article.images.card, alt: "" }} loading="lazy" />
          <span className="mn" style={ring}>
            <ArticlesArt />
            <b>{article.minutes}</b>
            <small>{minutesWord(article)}</small>
          </span>
        </figure>
        <div>
          <span className="ac-c">
            <Icon name={article.service.icon} />
            {topics[article.topics[0]]}
          </span>
          <h3>{fullTitle(article)}</h3>
          <p>{article.text}</p>
          <u>
            {read}
            <ForwardArrow width="22" height="22" />
          </u>
        </div>
      </a>
    </article>
  );
}
