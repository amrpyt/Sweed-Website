import type { HomeContent } from "@content/pages/home";
import { Cue } from "@/features/site/cue";

export function FaqSection({ c }: { c: HomeContent["faq"] }) {
  return (
    <section
      className="home-faq-blog-section__faqSection"
      id="faq"
      aria-labelledby="home-faq-title"
    >
      <div className="home-faq-blog-section__container">
        <div className="home-faq-blog-section__faqLayout">
          <div className="home-faq-blog-section__faqHeading">
            <p className="home-faq-blog-section__eyebrow">{c.eyebrow}</p>
            <h2 id="home-faq-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
          </div>
          <div className="home-faq-blog-section__accordion">
            <Cue say="ask" of=".home-faq-blog-section__accordion" />
            {c.faqItems.map((item, i) => (
              <div
                key={i}
                className="home-faq-blog-section__faqItem"
                data-open={i === 0 ? "true" : "false"}
              >
                <h3>
                  <button
                    id={`home-faq-trigger-${i}`}
                    type="button"
                    aria-controls={`home-faq-panel-${i}`}
                    aria-expanded={i === 0 ? "true" : "false"}
                  >
                    <span>{item.label}</span>
                    <i className="fas fa-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`home-faq-panel-${i}`}
                  className="home-faq-blog-section__faqPanel"
                  role="region"
                  aria-labelledby={`home-faq-trigger-${i}`}
                  hidden={i > 0}
                >
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
