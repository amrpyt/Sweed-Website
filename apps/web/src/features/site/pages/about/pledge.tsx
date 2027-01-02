import type { AboutContent } from "@content/pages/about";

export function PledgeSection({ c }: { c: AboutContent["pledge"] }) {
  return (
    <section className="pledge" id="pledge">
      <div className="container">
        <div className="pledge-box reveal">
          <h2 className="pl-t" data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p className="pl-x">{c.text}</p>
          <div className="pledge-list">
            {c.parts.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
