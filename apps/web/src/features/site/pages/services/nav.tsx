import type { NewService } from "@content/new-services";
import type { ServicesContent } from "@content/pages/services";
import { Icon } from "@/features/site/icon";
import { SwipeEdge } from "@/features/site/cue";

const linksLook = [
  { icon: "beam" },
  { icon: "growth" },
  { icon: "rocket" },
  { icon: "eye" },
  { icon: "megaphone" },
  { icon: "camera" },
  { icon: "billboard" },
  { icon: "gear" },
];

export function NavSection({
  c,
  added,
}: {
  c: ServicesContent["nav"];
  added: NewService[];
}) {
  return (
    <nav className="vt" data-jump-bar="" aria-label={c.ariaLabel}>
      <div>
        {c.links.map((item, i) => {
          const look = linksLook[i % linksLook.length];
          return (
            <a key={i} href={item.href}>
              <Icon name={look.icon} />
              <span>{item.label}</span>
            </a>
          );
        })}
        {added.map(({ slug, name, icon }) => (
          <a key={slug} href={`#svc-${slug}`}>
            <Icon name={icon} />
            <span>{name}</span>
          </a>
        ))}
      </div>
      <SwipeEdge />
    </nav>
  );
}
