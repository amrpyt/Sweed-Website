import type { AboutContent } from "@content/pages/about";
import { MethodSvg } from "./art";

export function MethodSection({ c }: { c: AboutContent["method"] }) {
  return (
    <section className="method" id="methodology" data-sweed-method-ready="true">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <p className="sec-lead reveal">{c.text}</p>
        <div className="method-track">
          <MethodSvg uid="progressPath" className="method-svg" />
          <div className="steps" id="steps">
            {c.blocks.map((item, i) => (
              <div key={i} className="step" tabIndex={0}>
                <div className="dot">{i + 1}</div>
                <div>
                  <b>{item.strong}</b>
                  <p>{item.text}</p>
                  <small>{item.small}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
