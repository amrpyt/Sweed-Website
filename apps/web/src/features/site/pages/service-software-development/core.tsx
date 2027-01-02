import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { SectionTitle } from "@/features/site/pages/service/title";
import { screens } from "./screens";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";

export function CoreSection({ c }: { c: SoftwareDevelopmentContent["core"] }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <div className="cd-c">
          <Cue say="choose" />
          <div className="cd-l">
            {c.builds.map((build, i) => (
              <button
                key={build.title}
                type="button"
                className={i === 0 ? "on" : ""}
              >
                <Icon name={build.icon} />
                <b>{build.title}</b>
              </button>
            ))}
          </div>
          <div className="cd-v">
            {c.builds.map((build, i) => (
              <article key={build.title} hidden={i > 0}>
                {screens[i]?.(c.screens)}
                <div>
                  <small>{build.small}</small>
                  <h3>{build.title}</h3>
                  <ul>
                    {build.items.map((item) => (
                      <li key={item}>
                        <CheckIcon width="18" height="18" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <SomeOf />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
