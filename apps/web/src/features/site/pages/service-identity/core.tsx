import type { IdentityContent } from "@content/pages/service-identity";
import { BackArrow, ForwardArrow } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Swl } from "@/features/site/pages/service/art";
import { SectionTitle } from "@/features/site/pages/service/title";
import { Cue } from "@/features/site/cue";

const MARKS = [
  "target",
  "rocket",
  "megaphone",
  "growth",
  "camera",
  "key",
  "rings",
  "billboard",
  "calendar",
  "vision",
  "beam",
  "report",
];

const logo = <Swl className="swl" />;

type Content = IdentityContent["core"];

/** الصفحات اللي من غير صور، مرسومة هنا. */
function Drawing({ c, kind }: { c: Content; kind: string }) {
  if (kind === "icons")
    return (
      <div className="gi">
        {MARKS.map((name) => (
          <i key={name}>
            <Icon name={name} />
          </i>
        ))}
      </div>
    );
  if (kind === "posts")
    return (
      <div className="gp">
        <b>
          {logo}
          <span>{c.posts.first}</span>
        </b>
        <b>
          <Pic image={c.posts.image} loading="lazy" />
          {logo}
        </b>
        <b>
          {logo}
          <span>{c.posts.last}</span>
        </b>
      </div>
    );
  return (
    <div className="gs">
      <b>
        {logo}
        {Array.from({ length: 4 }, (_, i) => (
          <s key={i} />
        ))}
      </b>
      <i>{logo}</i>
      <i>{logo}</i>
    </div>
  );
}

export function CoreSection({ c }: { c: Content }) {
  return (
    <section className="xc" id="x-core">
      <SectionTitle c={c} />
      <div className="container">
        <Cue say="open" of=".id-kt" />
        <div className="id-k">
          <div className="id-kt" role="group" aria-label={c.pagesLabel}>
            {c.pages.map((page, i) => (
              <button
                key={page.title}
                type="button"
                className={i === 0 ? "on" : ""}
                aria-pressed={i === 0}
              >
                <i>
                  <Icon name={page.icon} />
                </i>
                {page.title}
              </button>
            ))}
          </div>
          <div className="id-kb">
            <u aria-hidden="true" />
            {c.pages.map((page, i) => (
              <article key={page.title} hidden={i > 0}>
                <div className="r">
                  <small>{i + 1}</small>
                  <h3>{page.title}</h3>
                  <p>{page.text}</p>
                  {logo}
                </div>
                <figure className={`n${page.images.length}`}>
                  {page.images.map((file) => (
                    <Pic key={file} image={{ file, alt: "" }} loading="lazy" />
                  ))}
                  {page.drawing ? <Drawing c={c} kind={page.drawing} /> : null}
                </figure>
              </article>
            ))}
            <button type="button" className="id-n" aria-label={c.next}>
              <ForwardArrow width="22" height="22" />
            </button>
            <button type="button" className="id-p" aria-label={c.back}>
              <BackArrow width="22" height="22" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
