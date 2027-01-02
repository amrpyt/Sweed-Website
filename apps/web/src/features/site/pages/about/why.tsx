import type { AboutContent } from "@content/pages/about";
import { Icon } from "@/features/site/icon";

const blocksLook = [
  { icon: "board" },
  { icon: "team" },
  { icon: "report" },
  { icon: "chat" },
  { icon: "calendar" },
  { icon: "clock" },
];

export function WhySection({ c }: { c: AboutContent["why"] }) {
  return (
    <section id="why">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <div className="cards-3">
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div key={i} className="card reveal">
                <div className="ic">
                  <Icon name={look.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
