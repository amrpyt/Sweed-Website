import type { CSSProperties } from "react";
import type {
  DayKind,
  DigitalMarketingContent,
} from "@content/pages/service-digital-marketing";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";
import { SomeOf } from "@/features/site/some-of";

type Content = DigitalMarketingContent["core"];
type Plan = Content["plans"][number];

/** شهر كامل: كل يوم فيه إيه، وخط الحملة ماشي عليه. */
function Month({ c, plan }: { c: Content; plan: Plan }) {
  const kinds = Object.entries(plan.days) as [DayKind, number[]][];
  return (
    <ol className="mk-c" aria-label={c.monthLabel}>
      {Array.from({ length: 30 }, (_, i) => {
        const day = i + 1;
        const kind = kinds.find(([, days]) => days.includes(day))?.[0];
        const ad = plan.ads.find(([from, to]) => from <= day && day <= to);
        return (
          <li
            key={day}
            data-t={kind ?? ""}
            style={{ "--i": `${day}` } as CSSProperties}
            className={kind ? "" : "e"}
          >
            <i>{day}</i>
            {kind ? <b>{c.kinds[kind]}</b> : null}
            {ad ? (
              <u className={day === ad[0] ? "a" : day === ad[1] ? "z" : ""}>
                {day === ad[0] ? c.ad : null}
              </u>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function CoreSection({ c }: { c: Content }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="choose" />
        <div className="xsw mk-s" role="group" aria-label={c.choose}>
          {c.plans.map((plan, i) => (
            <button
              key={plan.button}
              type="button"
              data-l={i}
              className={i === c.first ? "on" : ""}
            >
              {plan.button}
            </button>
          ))}
        </div>
        {c.plans.map((plan, i) => (
          <div
            key={plan.button}
            className="mk-l"
            data-l={i}
            hidden={i !== c.first}
          >
            <div className="mk-b">
              <header>
                <Pic image={c.image} loading="lazy" />
                <b>{plan.name}</b>
                <span>{c.month}</span>
              </header>
              <Month c={c} plan={plan} />
            </div>
            <div className="mk-r">
              <h3>{c.get}</h3>
              <ul>
                {plan.items.map((item) => (
                  <li key={item.strong}>
                    <button type="button" data-t={item.kind}>
                      <i>
                        <Icon name={item.icon} />
                      </i>
                      <span>
                        <b>{item.strong}</b>
                        <small>{item.small}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <SomeOf />
            </div>
          </div>
        ))}
        <div className="xk-b">
          <a href="/offers" className="btn btn-ghost">
            <PlainActionParts>{c.more}</PlainActionParts>
          </a>
        </div>
      </div>
    </section>
  );
}
