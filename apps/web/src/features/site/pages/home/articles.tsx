import { dateText, fullTitle, minutesText, topics } from "@content/articles";
import { newArticles } from "@content/new-articles";
import type { HomeContent } from "@content/pages/home";
import { ActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";

/** المقالات الجديدة الأول، وبعدها المختارة، وعدد الكروت زي ما هو. */
const cardsOf = (chosen: HomeContent["articles"]["articleCards"]) =>
  [
    ...newArticles().map((article) => ({
      href: article.route,
      image: {
        file: article.images.card,
        alt: `صورة مقال ${fullTitle(article)}`,
      },
      label: topics[article.topics[0]],
      parts: [minutesText(article), dateText(article)],
      link: fullTitle(article),
      text: article.text,
    })),
    ...chosen,
  ].slice(0, chosen.length);

export function ArticlesSection({ c }: { c: HomeContent["articles"] }) {
  const cards = cardsOf(c.articleCards);
  return (
    <section
      className="home-faq-blog-section__blogSection"
      id="blog"
      aria-labelledby="home-blog-title"
    >
      <div className="home-faq-blog-section__container">
        <div className="home-faq-blog-section__blogHeading">
          <div>
            <p className="home-faq-blog-section__eyebrow">{c.eyebrow}</p>
            <h2 id="home-blog-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
          </div>
        </div>
        <div className="home-faq-blog-section__articlesStage">
          <div
            className="home-faq-blog-section__articlesViewport"
            data-testid="home-articles-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label={c.ariaLabel}
            aria-live="off"
          >
            <div className="home-faq-blog-section__articlesGrid">
              {cards.map((item, i) => (
                <article
                  key={i}
                  className="home-faq-blog-section__articleCard"
                  data-card-tone={i + 1}
                  data-testid="home-latest-article"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} من ${cards.length}: ${item.link}`}
                >
                  <a
                    href={item.href}
                    className="home-faq-blog-section__articleMedia"
                  >
                    <Pic
                      image={item.image}
                      loading="eager"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        left: "0",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        color: "transparent",
                      }}
                    />
                    <span>{item.label}</span>
                  </a>
                  <div className="home-faq-blog-section__articleBody">
                    <div className="home-faq-blog-section__articleMeta">
                      {item.parts.map((sub, j) => (
                        <span key={j}>{sub}</span>
                      ))}
                    </div>
                    <h3>
                      <a href={item.href}>{item.link}</a>
                    </h3>
                    <p>{item.text}</p>
                    <a
                      href={item.href}
                      className="home-faq-blog-section__readMore"
                    >
                      {c.readMore}
                      <i className="fas fa-arrow-left" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div
          className="home-faq-blog-section__articlesActions car-row"
          data-car="fb"
        >
          <a
            href="/articles"
            className="brand-action-button__actionButton brand-action-button__primary brand-action-button__compact"
          >
            <ActionParts>{c.label}</ActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
