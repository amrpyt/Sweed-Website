import {
  articleHref,
  allArticles,
  fullTitle,
  minutesText,
  topics,
  type Article,
} from "@content/articles";
import type { ArticlesContent } from "@content/pages/articles";
import { ForwardArrow, RouteStar, SkNorth } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { ArticlesStars3 } from "./art";
import { Cue } from "@/features/site/cue";

/** المقال اللي مالوش مشكلة مكتوبة ما بيظهرش هنا. */
const solving = () => allArticles().filter(({ problem }) => problem.text);
const about = (article: Article) =>
  `${topics[article.topics[0]]}، ${minutesText(article)}`;

export function ProblemsSection({ c }: { c: ArticlesContent["problems"] }) {
  const articles = solving();
  const first = articles[0]!;
  return (
    <section className="ap" id="by-problem">
      <ArticlesStars3 className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <Cue say="choose" of=".ap-l" />
        <div className="ap-g">
          <div className="ap-l" role="group" aria-label={c.list}>
            {articles.map((article) => (
              <button
                key={article.slug}
                type="button"
                className={article === first ? "on" : undefined}
                data-h={articleHref(article)}
                data-c={about(article)}
                data-n={fullTitle(article)}
              >
                <span>
                  <Icon name={article.problem.icon} />
                </span>
                {article.problem.text}
              </button>
            ))}
          </div>
          <div className="ap-s">
            <SkNorth uid="articles-problems" className="sk-north apd" />
            <div className="ev open" aria-live="polite">
              <div className="ev-b" />
              <a className="ev-p" href={articleHref(first)}>
                <Pic image={{ file: first.images.cover, alt: "" }} />
                <span>
                  <small>{about(first)}</small>
                  <b>{fullTitle(first)}</b>
                  <em>
                    {c.open}
                    <ForwardArrow width="22" height="22" />
                  </em>
                </span>
              </a>
              <div className="ev-f" />
              <div className="ev-t" />
              <i className="ev-s">
                <RouteStar className="st4" />
              </i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** صور المظروف، كل واحدة بتتحمل لما مشكلتها تتختار. */
export function EnvelopePictures() {
  return (
    <div hidden id="artPics">
      {solving().map(({ slug, images }) => (
        <Pic
          key={slug}
          image={{ file: images.cover, alt: "" }}
          loading="lazy"
        />
      ))}
    </div>
  );
}
