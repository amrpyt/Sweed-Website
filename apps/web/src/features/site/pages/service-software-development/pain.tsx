import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { Icon } from "@/features/site/icon";
import { SectionTitle } from "@/features/site/pages/service/title";

const blocksLook = [
  {
    itemsLook: [
      { icon: "megaphone" },
      { icon: "book" },
      { icon: "mic" },
      { icon: "report" },
      { icon: "consultant" },
    ],
  },
  {
    itemsLook: [
      { icon: "briefcase" },
      { icon: "coins" },
      { icon: "compassRose" },
      { icon: "van" },
      { icon: "consultant" },
    ],
  },
];

export function PainSection({ c }: { c: SoftwareDevelopmentContent["pain"] }) {
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container cd-p">
        {c.blocks.map((item, i) => {
          const look = blocksLook[i % blocksLook.length];
          return (
            <div key={i} className={i === 0 ? "ln a" : "ln z"}>
              <h3>{item.title}</h3>
              <ol>
                {item.items.map((sub, j) => {
                  const subLook = look.itemsLook[j % look.itemsLook.length];
                  return (
                    <li key={j}>
                      <i>
                        <Icon name={subLook.icon} />
                      </i>
                      <b>{sub}</b>
                    </li>
                  );
                })}
              </ol>
              <u />
              <p>{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
