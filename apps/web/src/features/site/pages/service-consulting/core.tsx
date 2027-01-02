import type { ConsultingContent } from "@content/pages/service-consulting";
import { CheckIcon } from "@/features/site/art";
import { RouteStar3 } from "@/features/site/pages/service-consulting/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";

export function CoreSection({ c }: { c: ConsultingContent["core"] }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="open" of=".bz-d" />
        <div className="bz-c">
          <div className="bz-d">
            {c.systems.map((system, i) => (
              <button
                key={system.title}
                type="button"
                className={i === 0 ? "on" : ""}
                aria-pressed={i === 0}
              >
                <i>
                  <Icon name={system.icon} />
                </i>
                <b>{system.button}</b>
                <s aria-hidden="true">{i + 1}</s>
              </button>
            ))}
            <RouteStar3 className="bz-st" />
          </div>
          <div className="bz-f">
            {c.systems.map((system, i) => (
              <article key={system.title} hidden={i > 0}>
                <header>
                  <Pic image={system.image} loading="lazy" />
                  <i>
                    <Icon name={system.icon} />
                  </i>
                  <div>
                    <small>{system.small}</small>
                    <h3>{system.title}</h3>
                  </div>
                </header>
                <ul>
                  {system.items.map((item) => (
                    <li key={item}>
                      <CheckIcon width="18" height="18" />
                      {item}
                    </li>
                  ))}
                </ul>
                <SomeOf />
                <p>
                  <span>{c.change}</span>
                  <b>{system.change}</b>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
