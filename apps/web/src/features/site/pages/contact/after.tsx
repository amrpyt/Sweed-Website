import type { ContactContent } from "@content/pages/contact";
import { Icon } from "@/features/site/icon";

const itemsLook = [{ icon: "chat" }, { icon: "team" }, { icon: "plan" }];

export function AfterSection({ c }: { c: ContactContent["after"] }) {
  return (
    <section className="ka" id="after">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="container">
        <ol>
          {c.items.map((item, i) => {
            const look = itemsLook[i % itemsLook.length];
            return (
              <li key={i}>
                <span>
                  <Icon name={look.icon} />
                </span>
                <b>{item.strong}</b>
                <p>{item.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
