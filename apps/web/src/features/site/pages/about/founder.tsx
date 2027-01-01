import type { AboutContent } from "@content/pages/about";
import { Pic } from "@/features/site/pic";

export function FounderSection({ c }: { c: AboutContent["founder"] }) {
  return (
    <section className="founder" id="founder">
      <div className="container">
        <div className="founder-card reveal">
          <div
            className="avatar"
            data-sweed-portrait-ready="true"
            style={{ overflow: "hidden" }}
          >
            <Pic
              image={c.image}
              loading="eager"
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
              }}
            />
          </div>
          <div>
            <p className="founder-quote">{c.text}</p>
            <p className="founder-sign">
              <b>{c.strong}</b>
              {c.parts.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
