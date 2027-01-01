import type { DiagnosisContent } from "@content/pages/service-diagnosis";
import { bookLabel, session } from "@content/session";
import { RouteStar4 } from "@/features/site/pages/service-diagnosis/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

export function PainSection({ c }: { c: DiagnosisContent["pain"] }) {
  const first = c.problems[0]!;
  return (
    <section className="xp" id="x-pain">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="choose" of=".dg-q" />
        <div className="dg-b">
          <div className="dg-q">
            {c.problems.map((problem, i) => (
              <button
                key={problem.label}
                type="button"
                className={i === 0 ? "on" : ""}
                aria-pressed={i === 0}
                data-h={problem.href}
                data-t={problem.answer}
              >
                <i>
                  <Icon name={problem.icon} />
                </i>
                <span>{problem.label}</span>
              </button>
            ))}
          </div>
          <div
            className="dg-r"
            data-sure={c.sure}
            data-here={c.here}
            data-service={c.service}
            data-book={c.book === bookLabel ? session.book : c.book}
            data-free={session.free || undefined}
          >
            {c.problems.map((problem, i) => (
              <figure key={problem.label} className={i === 0 ? "on" : ""}>
                <Pic image={problem.image} loading="lazy" />
              </figure>
            ))}
            <RouteStar4 className="dg-o" />
            <div>
              <span>{c.start}</span>
              <b>{first.answer}</b>
              <p>{c.sure}</p>
              <a href={first.href} className="btn btn-primary">
                <PlainActionParts>{c.service}</PlainActionParts>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
