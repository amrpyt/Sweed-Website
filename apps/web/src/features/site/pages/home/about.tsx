import { type CSSProperties } from "react";
import type { HomeContent } from "@content/pages/home";
import { videos } from "@content/videos";
import { ActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { pad2 } from "@/features/site/format";

const itemsLook = [
  {
    icon: "chat",
  },
  {
    icon: "shield",
  },
  {
    icon: "rings",
  },
  {
    icon: "key",
  },
];

export function AboutSection({ c }: { c: HomeContent["about"] }) {
  return (
    <section
      className="home-blit-scroll-section__section"
      id="about"
      aria-labelledby="home-about-title"
    >
      <div className="home-blit-scroll-section__container">
        <header className="home-blit-scroll-section__sectionHeader">
          <div
            className="reveal__reveal reveal__soft home-blit-scroll-section__introBlock"
            data-motion-visible="false"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <p className="home-blit-scroll-section__sectionLabel">
              {c.sectionLabel}
            </p>
            <h2 id="home-about-title" data-fit="">
              {`${c.title} `}
              <span className="hl">{c.highlight}</span>
            </h2>
            <p className="home-blit-scroll-section__lead">{c.lead}</p>
          </div>
        </header>
        <div className="home-blit-scroll-section__storyGrid">
          <div
            className="home-blit-scroll-section__mediaColumn"
            data-about-media="true"
          >
            <div className="home-blit-scroll-section__mediaUnit">
              <button
                className="home-video-dialog__trigger home-blit-scroll-section__videoTrigger"
                data-testid="home-about-video-trigger"
                type="button"
                aria-haspopup="dialog"
                aria-controls="home-video"
              >
                <span className="home-blit-scroll-section__mediaFrame">
                  <Pic
                    image={c.image}
                    className="home-blit-scroll-section__poster"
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
                  <span
                    className="home-blit-scroll-section__mediaShade"
                    aria-hidden="true"
                  />
                  <span className="home-blit-scroll-section__mediaCopy">
                    <small>{c.small}</small>
                    <strong>{c.strong}</strong>
                  </span>
                </span>
                <span
                  className="home-video-dialog__playBadge"
                  aria-hidden="true"
                >
                  <i className="fas fa-play" />
                </span>
                <span className="home-video-dialog__playLabel">
                  {c.playLabel}
                </span>
              </button>
              <dialog
                id="home-video"
                className="home-video-dialog__dialog"
                aria-labelledby="home-video-title"
              >
                <div className="home-video-dialog__dialogPanel">
                  <div className="home-video-dialog__dialogHeader">
                    <h2 id="home-video-title">{c.title2}</h2>
                    <button
                      className="home-video-dialog__closeButton"
                      type="button"
                      aria-label={c.ariaLabel}
                    >
                      <i className="fas fa-xmark" aria-hidden="true" />
                    </button>
                  </div>
                  <div
                    className="home-video-dialog__videoFrame"
                    data-video={videos.intro}
                  >
                    <span className="demo-video">{c.label}</span>
                  </div>
                </div>
              </dialog>
              <div
                className="home-blit-scroll-section__mediaMeta"
                aria-label={c.ariaLabel2}
              >
                {c.parts.map((item, i) => (
                  <span key={i}>
                    <strong>{item.strong}</strong>
                    <small>{item.small}</small>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="home-blit-scroll-section__copyColumn">
            <div className="home-blit-scroll-section__story">
              <div
                className="reveal__reveal reveal__soft"
                data-motion-visible="false"
                style={{ "--reveal-delay": "0ms" } as CSSProperties}
              >
                <p>{c.text}</p>
              </div>
            </div>
            <ul
              className="home-blit-scroll-section__points"
              aria-label={c.ariaLabel3}
            >
              {c.items.map((item, i) => {
                const look = itemsLook[i % itemsLook.length];
                return (
                  <li
                    key={i}
                    className="reveal__reveal reveal__soft"
                    data-motion-visible="false"
                    style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
                  >
                    <span
                      className="home-blit-scroll-section__pointIndex"
                      aria-hidden="true"
                    >
                      {pad2(i + 1)}
                    </span>
                    <span
                      className="home-blit-scroll-section__pointIcon"
                      aria-hidden="true"
                    >
                      <Icon name={look.icon} />
                    </span>
                    <span className="home-blit-scroll-section__pointCopy">
                      <strong>{item.strong}</strong>
                      <small>{item.small}</small>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div
          className="reveal__reveal reveal__soft home-blit-scroll-section__directionBand"
          data-motion-visible="false"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          {c.directionStatements.map((item, i) => (
            <div
              key={i}
              className="home-blit-scroll-section__directionStatement"
            >
              <span>{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
          <a
            href="/about"
            className="brand-action-button__actionButton brand-action-button__primary brand-action-button__compact home-blit-scroll-section__aboutLink"
          >
            <ActionParts>{c.label2}</ActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
