import type { AboutContent } from "@content/pages/about";
import { Compass } from "./art";

export function PromiseSection({ c }: { c: AboutContent["promise"] }) {
  return (
    <section className="promise" id="promise">
      <div className="container">
        <span className="half" id="promiseRight">
          {c.label}
        </span>{" "}
        <Compass className="compass" />{" "}
        <span className="half" id="promiseLeft">
          {c.label2}
        </span>
        <p className="sub reveal">{c.text}</p>
      </div>
    </section>
  );
}
