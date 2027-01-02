import type { HomeContent } from "@content/pages/home";
import { SkNorth, WaveSvg } from "@/features/site/art";
import { ActionParts } from "@/features/site/action-parts";
import { Pic } from "@/features/site/pic";

const WORD = { display: "inline-block", whiteSpace: "pre" } as const;

/** كل كلمة لوحدها عشان تظهر واحدة ورا التانية. */
const Words = ({ text }: { text: string }) =>
  text.split(" ").map((word) => (
    <span key={word} data-word="true" style={WORD}>
      {`${word} `}
    </span>
  ));

export function HeroSection({ c }: { c: HomeContent["hero"] }) {
  return (
    <div className="hero-pin">
      <section className="home-public-page__hero" id="home">
        <div className="home-public-page__gridLineLeft" aria-hidden="true">
          <span className="home-public-page__redDot" />
        </div>
        <div className="home-public-page__gridLineRight" aria-hidden="true">
          <span className="home-public-page__redDot" />
        </div>
        {Array.from({ length: 2 }, (_, i) => (
          <div
            key={i}
            className={
              i === 0
                ? "home-public-page__dottedMatrix home-public-page__matrixLeft"
                : "home-public-page__dottedMatrix home-public-page__matrixRight"
            }
            aria-hidden="true"
          />
        ))}
        <div className="home-public-page__container">
          <div className="home-public-page__heroContent">
            <div className="home-public-page__heroEyebrowWrapper">
              <p className="home-public-page__heroEyebrow">{c.heroEyebrow}</p>
            </div>
            <h1 className="home-public-page__heroH1" data-fit="" suppressHydrationWarning>
              <span className="home-public-page__h1Line">
                <Words text={c.title} />
                <br className="b2" />
                <Words text={c.titleEnd} />
              </span>
              <br className="home-public-page__h1Break" />
              <span className="home-public-page__h1Line">
                <span
                  data-word="true"
                  className="home-public-page__highlightText"
                  style={WORD}
                >
                  {c.highlight}
                </span>
              </span>
            </h1>
            <div>
              <div className="home-public-page__heroActions">
                {c.buttons.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    className={
                      i === 0
                        ? "button button--lg button--primary brand-action-button__actionButton brand-action-button__primary brand-action-button__hero"
                        : "button button--lg button--primary brand-action-button__actionButton brand-action-button__secondary brand-action-button__hero"
                    }
                  >
                    <ActionParts>{item}</ActionParts>
                  </button>
                ))}
              </div>
            </div>
            <div className="home-public-page__heroTrustLine">
              <p>
                <b>{c.strong}</b>
                <span>{c.label}</span>
              </p>
            </div>
            <div className="h2p" aria-hidden="true">
              <i className="h2r" />
              <SkNorth uid="k6" className="sk-north h2n" />
            </div>
            <div className="home-public-page__buildingSection">
              <div className="home-public-page__buildingWrapper">
                <WaveSvg className="home-public-page__waveSvg" />
                <div data-beam="pulse-outside">
                  <div className="home-public-page__heroMediaArtwork">
                    <div className="home-public-page__buildingBeamFrame">
                      <Pic
                        priority
                        sizes="(max-width: 768px) 100vw, 1440px"
                        image={c.image}
                        width="800"
                        height="450"
                        className="home-public-page__buildingImg"
                        loading="eager"
                        style={{ color: "transparent" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="home-public-page__pyramidOverlay" aria-hidden="true" />
      </section>
    </div>
  );
}
