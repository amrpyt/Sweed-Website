import type { HomeContent } from "@content/pages/home";
import { publicOnly } from "@content/approval";
import { reviews } from "@content/reviews";
import { pad2 } from "@/features/site/format";
import { swipe } from "@/features/site/swipe";

export function ReviewsSection({ c }: { c: HomeContent["reviews"] }) {
  const shown = publicOnly(reviews).slice(0, 5);
  if (!shown.length) return null;
  return (
    <section
      className="home-testimonials-section__section"
      aria-labelledby="home-testimonials-title"
    >
      <div className="home-testimonials-section__heading">
        <span>{c.label}</span>
        <h2 id="home-testimonials-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p>{c.text}</p>
      </div>
      <div
        className="home-testimonials-section__marquee"
        aria-label={c.ariaLabel}
      >
        <div className="home-testimonials-section__track" {...swipe}>
          {Array.from({ length: 2 }, (_, i) => (
            <div
              key={i}
              className="home-testimonials-section__group"
              aria-hidden={i === 0 ? "false" : "true"}
            >
              {shown.map((review, j) => (
                <article key={j} className="home-testimonials-section__card">
                  <span
                    className="home-testimonials-section__quoteMark"
                    aria-hidden="true"
                  >
                    {"“"}
                  </span>
                  <p>{review.text}</p>
                  <footer>
                    <span
                      className="home-testimonials-section__avatar"
                      aria-hidden="true"
                    >
                      {pad2(j + 1)}
                    </span>
                    <span>
                      <strong>{review.name}</strong>
                      <small>{review.role}</small>
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
