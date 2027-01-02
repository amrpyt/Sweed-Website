import type { AboutContent } from "@content/pages/about";
import { Icon } from "@/features/site/icon";

const blocksLook = [{ icon: "binoculars" }, { icon: "chat" }];

const blocksLook1 = [
  { icon: "target" },
  { icon: "shield" },
  { icon: "rings" },
  { icon: "beam" },
  { icon: "key" },
  { icon: "cheetah" },
];

export function ValuesSection({ c }: { c: AboutContent["values"] }) {
  return (
    <section id="values">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <div className="cards-2">
          {c.blocks.map((item, i) => {
            const look = blocksLook[i % blocksLook.length];
            return (
              <div key={i} className="card reveal">
                <span className="vi">
                  <Icon name={look.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
        <h3 className="sub-t">{c.title2}</h3>
        <div className="cards-3">
          {c.blocks2.map((item, i) => {
            const look = blocksLook1[i % blocksLook1.length];
            return (
              <div key={i} className="card reveal">
                <span className="vi">
                  <Icon name={look.icon} />
                </span>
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
