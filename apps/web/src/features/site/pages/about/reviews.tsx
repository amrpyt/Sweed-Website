import type { AboutContent } from "@content/pages/about";
import { publicOnly } from "@content/approval";
import { reviews } from "@content/reviews";
import { swipe } from "@/features/site/swipe";

export function ReviewsSection({ c }: { c: AboutContent["reviews"] }) {
  const shown = publicOnly(reviews);
  if (!shown.length) return null;
  return (
    <section className="testi" id="testimonials">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <div className="mq mq-say" {...swipe}>
          <div className="mq-t">
            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={i}
                className="mq-g"
                aria-hidden={i === 0 ? undefined : "true"}
              >
                {shown.map((review, j) => (
                  <div key={j} className="t-card">
                    <span className="tq" aria-hidden="true">
                      {"“"}
                    </span>
                    <p>{review.text}</p>
                    <b>{review.name}</b>
                    <small>{review.role}</small>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
