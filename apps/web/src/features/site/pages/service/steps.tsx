import { SectionTitle } from "./title";
import type { Title } from "./types";

type Step = { strong: string; text?: string };

/** خطوات الشغل مرقمة، وبتنور مع النزول. */
export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="xw-s">
      {steps.map((item, i) => (
        <li key={i}>
          <i>{i + 1}</i>
          <b>{item.strong}</b>
          {item.text ? <p>{item.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}

export function StepsSection({ c, steps }: { c: Title; steps: Step[] }) {
  return (
    <section className="xw xw-l" id="x-steps">
      <SectionTitle c={c} />
      <div className="container">
        <StepList steps={steps} />
      </div>
    </section>
  );
}
