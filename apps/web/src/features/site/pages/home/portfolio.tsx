import { TemporaryLabel } from "@/features/site/temporary";
import type { HomeContent } from "@content/pages/home";
import { publicOnly } from "@content/approval";
import { homeProjects } from "@content/projects";
import { ActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";
import { swipe } from "@/features/site/swipe";

export function PortfolioSection({ c }: { c: HomeContent["portfolio"] }) {
  const shown = publicOnly(homeProjects);
  if (!shown.length) return null;
  return (
    <section
      className="home-archigreen-projects-section__section"
      id="portfolio"
      aria-labelledby="home-portfolio-title"
    >
      <div className="home-archigreen-projects-section__container">
        <div className="home-archigreen-projects-section__headingLayout">
          <div className="home-archigreen-projects-section__headingCopy">
            <p className="home-archigreen-projects-section__kicker">
              {c.kicker}
            </p>
            <h2 id="home-portfolio-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p>{c.text}</p>
          </div>
        </div>
        <div className="home-archigreen-projects-section__carouselStage">
          <div
            className="home-archigreen-projects-section__projectsViewport" {...swipe}
            data-testid="home-portfolio-viewport"
            role="region"
            aria-roledescription="carousel"
            aria-label={c.ariaLabel}
            aria-live="off"
          >
            <div
              className="home-archigreen-projects-section__projectsTrack"
              data-testid="home-portfolio-track"
            >
              {shown.map((item, i) => (
                <article
                  key={i}
                  className="home-archigreen-projects-section__projectCard"
                  role="group"
                  aria-label={`${i + 1} من ${shown.length}، ${item.title}`}
                >
                  <figure className="home-archigreen-projects-section__projectMedia">
                    <Pic
                      image={item.image}
                      loading="lazy"
                      style={{
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        inset: "0",
                      }}
                    />
                  </figure>
                  <div className="home-archigreen-projects-section__projectBody">
                    <div className="home-archigreen-projects-section__projectMeta">
                      <span>{item.field}</span>
                      {item.approval ? null : (
                        <TemporaryLabel>{c.label}</TemporaryLabel>
                      )}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.story}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div
          className="home-archigreen-projects-section__headingActions car-row"
          data-car="pf"
        >
          <button
            type="button"
            className="home-archigreen-projects-section__carouselNavButton home-archigreen-projects-section__carouselPrevious"
            data-testid="home-portfolio-prev"
            aria-label={c.ariaLabel2}
          >
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </button>
          <a
            href="/portfolio"
            className="brand-action-button__actionButton brand-action-button__secondary brand-action-button__compact"
          >
            <ActionParts>{c.label2}</ActionParts>
          </a>
          <button
            type="button"
            className="home-archigreen-projects-section__carouselNavButton home-archigreen-projects-section__carouselNext"
            data-testid="home-portfolio-next"
            aria-label={c.ariaLabel3}
          >
            <i className="fas fa-arrow-left" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
