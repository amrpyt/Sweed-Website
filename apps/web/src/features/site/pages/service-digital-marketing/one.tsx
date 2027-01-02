import type { DigitalMarketingContent } from "@content/pages/service-digital-marketing";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { SomeOf } from "@/features/site/some-of";

const cardsLook = [{ icon: "key" }, { icon: "target" }, { icon: "pie" }];

export function OneSection({ c }: { c: DigitalMarketingContent["one"] }) {
  return (
    <section className="xg mk-o" id="x-one">
      <SectionTitle c={c} />
      <div className="container">
        <div className="mk-3">
          {c.cards.map((item, i) => {
            const look = cardsLook[i % cardsLook.length];
            return (
              <article key={i}>
                <Pic image={item.image} loading="lazy" />
                <i>
                  <Icon name={look.icon} />
                </i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul>
                  {item.items.map((sub, j) => (
                    <li key={j}>
                      <CheckIcon width="18" height="18" />
                      {sub}
                    </li>
                  ))}
                </ul>
                <SomeOf />
                <strong>{item.strong}</strong>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
