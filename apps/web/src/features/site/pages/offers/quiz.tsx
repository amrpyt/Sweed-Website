import type { OffersContent } from "@content/pages/offers";
import { BackArrow, RouteStar, SkRose3 } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Cue } from "@/features/site/cue";

const blocksLook = [
  {
    buttonsLook: [
      { icon: "idea" },
      { icon: "rocket" },
      { icon: "eye" },
      { icon: "megaphone" },
      { icon: "camera" },
      { icon: "billboard" },
      { icon: "board" },
      { icon: "gear" },
    ],
  },
  {
    buttonsLook: [{ icon: "rocket" }, { icon: "growth" }, { icon: "factory" }],
  },
  {
    buttonsLook: [
      { icon: "clock" },
      { icon: "calendar" },
      { icon: "binoculars" },
    ],
  },
];

export function QuizSection({ c }: { c: OffersContent["quiz"] }) {
  return (
    <section className="qz" id="quiz">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <div className="qz-card">
          <SkRose3 className="sk-rose qr" />
          <div className="qz-road" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => (
              <i key={i} />
            ))}
            <b>
              <RouteStar className="st4" />
            </b>
          </div>
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div key={i} className={i === 0 ? "qz-s on" : "qz-s"} data-i={i}>
                <h3>{item.title}</h3>
                <Cue say="choose" />
                <div className={i === 0 ? "qz-o n8" : "qz-o n3"}>
                  {item.buttons.map((sub, j) => {
                    const subLook =
                      look.buttonsLook[j % look.buttonsLook.length];
                    return (
                      <button key={j} type="button" data-v={j}>
                        <span>
                          <Icon name={subLook.icon} />
                        </span>
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <div
            className="qz-r"
            data-package={c.package}
            data-with={c.with}
            data-starts={c.starts.join("|")}
          >
            <div className="qz-win">
              <span className="qz-ic" />
              <small>{c.small}</small>
              <h3 />
              <p />
            </div>
            <div className="btns">
              {c.buttons.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
                  data-go={i === 0 ? "pk" : "cta"}
                >
                  <PlainActionParts>{item}</PlainActionParts>
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="qz-back" hidden>
            <BackArrow width="22" height="22" />
            {c.button}
          </button>
        </div>
      </div>
    </section>
  );
}
