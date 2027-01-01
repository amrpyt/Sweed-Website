import type { PortfolioContent } from "@content/pages/portfolio";
import { Icon } from "@/features/site/icon";
import { SwipeEdge } from "@/features/site/cue";

const buttonsLook = [
  { target: "top", icon: "star" },
  { target: "consulting-work", icon: "growth" },
  { target: "foundation-work", icon: "rocket" },
  { target: "branding-work", icon: "eye" },
  { target: "marketing-work", icon: "megaphone" },
  { target: "media-work", icon: "camera" },
  { target: "advertising-work", icon: "billboard" },
  { target: "web-work", icon: "gear" },
];

export function FiltersSection({ c }: { c: PortfolioContent["filters"] }) {
  return (
    <div className="filters" id="filters">
      <div className="container">
        {c.buttons.map((item, i) => {
          const look = buttonsLook[i % buttonsLook.length];
          return (
            <button
              key={i}
              type="button"
              className={i === 0 ? "f-btn active" : "f-btn"}
              data-target={look.target}
            >
              <Icon name={look.icon} />
              {item}
            </button>
          );
        })}
      </div>
      <SwipeEdge />
    </div>
  );
}
