import { type CSSProperties } from "react";
import type { HomeContent } from "@content/pages/home";
import { DirectionDial } from "@/features/site/art";
import { ActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { pad2 } from "@/features/site/format";
import { Cue } from "@/features/site/cue";

const problemCardsLook = [
  {
    icon: "hourglass",
  },
  {
    icon: "megaphone",
  },
  {
    icon: "eye",
  },
  {
    icon: "key",
  },
  {
    icon: "binoculars",
  },
  {
    icon: "briefcase",
  },
];

export function ProblemsSection({ c }: { c: HomeContent["problems"] }) {
  return (
    <section
      className="home-problems-compass-section__section"
      id="problems"
      aria-labelledby="home-problems-title"
    >
      <div className="home-problems-compass-section__container">
        <header
          className="home-problems-compass-section__heading"
          data-problems-heading="true"
        >
          <h2 id="home-problems-title" data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p>{c.text}</p>
        </header>
        <Cue
          say="choose"
          at="wide"
          of=".home-problems-compass-section__problemList"
        />
        <div
          className="home-problems-compass-section__problemLayout"
          data-has-selection="false"
        >
          <div
            className="home-problems-compass-section__directionHub"
            data-active="false"
            data-dial-angle="0"
            data-problems-visual="true"
            data-testid="home-direction-dial"
            style={{ "--dial-angle": "0deg" } as CSSProperties}
          >
            <div className="home-problems-compass-section__dialShell">
              <DirectionDial className="home-problems-compass-section__directionDial" />
            </div>
            <div
              className="home-problems-compass-section__resultPanel"
              aria-live="polite"
              data-active="false"
              data-chosen={c.chosen}
              data-need={c.need}
              data-start={c.start}
            >
              <span className="home-problems-compass-section__resultEyebrow">
                {c.resultEyebrow}
              </span>
              <strong data-testid="home-direction-service">{c.strong}</strong>
              <p>{c.text2}</p>
              <button
                className="brand-action-button__actionButton brand-action-button__primary brand-action-button__compact"
                type="button"
                disabled
              >
                <ActionParts>{c.label}</ActionParts>
              </button>
            </div>
          </div>
          <Cue
            say="choose"
            at="phone"
            of=".home-problems-compass-section__problemList"
          />
          <div
            className="home-problems-compass-section__problemList"
            role="group"
            aria-label={c.ariaLabel}
          >
            {c.problemCards.map((item, i) => {
              const look = problemCardsLook[i % problemCardsLook.length];
              return (
                <button
                  key={i}
                  className="home-problems-compass-section__problemCard"
                  data-active="false"
                  data-problem-card="true"
                  data-service={item.service}
                  data-answer={item.answer}
                  data-testid="home-problem-card"
                  type="button"
                  aria-pressed="false"
                >
                  <span
                    className="home-problems-compass-section__cardNumber"
                    aria-hidden="true"
                  >
                    {pad2(i + 1)}
                  </span>
                  <span
                    className="home-problems-compass-section__cardIcon"
                    aria-hidden="true"
                  >
                    <Icon name={look.icon} />
                  </span>
                  <strong>{item.problem}</strong>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
