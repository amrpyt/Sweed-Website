import type { Article } from "@content/articles";
import { dateText, topics } from "@content/articles";
import { articlePage as c } from "@content/pages/article";
import { ChevronIcon, SkNorth } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { ArticleStars } from "./art";

export function HeroSection({ article }: { article: Article }) {
  return (
    <section className="rdh" id="article-hero">
      <ArticleStars className="sk-stars " />
      <SkNorth uid="article-hero" className="sk-north rn1" />
      <div className="container">
        <nav className="crumb" aria-label={c.place}>
          <a href="/">{c.home}</a>
          <ChevronIcon width="15" height="15" />
          <a href="/articles">{c.all}</a>
          <ChevronIcon width="15" height="15" />
          <b>{topics[article.topics[0]]}</b>
        </nav>
        <h1 data-fit="" suppressHydrationWarning>
          {`${article.title[0]} `}
          <span className="hl">{article.title[1]}</span>
        </h1>
        <p>{article.text}</p>
        <div className="rdm">
          <span>
            <Icon name="team" />
            {c.author}
          </span>
          <span>
            <Icon name="calendar" />
            {dateText(article)}
          </span>
          <span>
            <Icon name="clock" />
            {article.readTime}
          </span>
        </div>
        <figure>
          <Pic image={{ file: article.images.cover, alt: "" }} priority />
        </figure>
      </div>
    </section>
  );
}
