import type { ServicesContent } from "@content/pages/services";
import { SkNorth } from "@/features/site/art";
import { ServicesStars4 } from "@/features/site/pages/services/art";
import { Icon } from "@/features/site/icon";

const itemsLook = [
  { icon: "binoculars" },
  { icon: "idea" },
  { icon: "shield" },
];

export function PromiseSection({ c }: { c: ServicesContent["promise"] }) {
  return (
    <section className="vp" id="promise">
      <ServicesStars4 className="sk-stars " />
      <SkNorth uid="k12" className="sk-north vp-n" />
      <div className="container">
        <h2>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <ul>
          {c.items.map((item, i) => {
            const look = itemsLook[i % itemsLook.length];
            return (
              <li key={i}>
                <Icon name={look.icon} />
                <b>{item.strong}</b>
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
