import type { BrandingContent } from "@content/pages/service-branding";
import { BrandingStars3 } from "@/features/site/pages/service-branding/art";
import { RouteStar2 } from "@/features/site/pages/service/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

/* أيقونة كل دور، وأيقونة كل شباك فيه بالترتيب. */
const FLOORS = [
  {
    icon: "binoculars",
    items: [
      "report",
      "briefcase",
      "rings",
      "mic",
      "board",
      "binoculars",
      "growth",
      "vision",
      "shield",
      "checklist",
      "target",
      "team",
      "pie",
      "key",
      "star",
      "map",
      "chat",
      "book",
    ],
  },
  {
    icon: "eye",
    items: [
      "consultant",
      "eye",
      "plan",
      "chat",
      "beam",
      "star",
      "team",
      "eye",
      "camera",
      "van",
      "camera",
      "consultant",
      "shield",
      "briefcase",
      "book",
    ],
  },
  {
    icon: "rocket",
    items: [
      "road",
      "report",
      "briefcase",
      "book",
      "calendar",
      "target",
      "chat",
      "coffee",
      "rocket",
      "rocket",
      "team",
      "coins",
      "camera",
      "pie",
      "key",
    ],
  },
];

export function CoreSection({ c }: { c: BrandingContent["core"] }) {
  return (
    <section className="xc bc" id="x-core">
      <SectionTitle c={c} />
      <div className="container bc-g">
        <div className="bc-t">
          <div>
            <BrandingStars3 className="sk-stars xn" />
            <div className="bd ">
              <RouteStar2 className="bd-s" />
              <Pic image={c.image} />
              <div className="bd-r">
                {c.imgs.map((item, i) => (
                  <Pic key={i} image={item.image} />
                ))}
              </div>
              <i className="bd-l" aria-hidden="true" />
            </div>
            <u className="bc-p" aria-hidden="true">
              {c.under}
            </u>
            <p aria-live="polite">
              <b>{c.strong}</b>
              <span>{c.label2}</span>
            </p>
          </div>
        </div>
        <div className="bc-l" data-picks="">
          <Cue say="choose" of=".bc-l" />
          {c.blocks.map((item, i) => {
            const look = FLOORS[i]!;
            return (
              <section key={i} data-f={i} aria-label={item.ariaLabel}>
                <header>
                  <Pic image={item.image} loading="lazy" />
                  <i>
                    <Icon name={look.icon} />
                  </i>
                  <span>
                    <small>{item.small}</small>
                    <h3>{item.title}</h3>
                  </span>
                </header>
                <ul>
                  {item.items.map((sub, j) => {
                    return (
                      <li key={j}>
                        <button type="button" aria-pressed="false">
                          <i>
                            <Icon name={look.items[j]!} />
                          </i>
                          <span>
                            <b>{sub.strong}</b>
                            <small>{sub.small}</small>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
          <p className="bc-x">
            <Icon name="rings" />
            <span>{c.label3}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
