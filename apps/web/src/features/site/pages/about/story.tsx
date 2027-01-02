import type { AboutContent } from "@content/pages/about";
import { videos } from "@content/videos";
import { PlayIcon } from "@/features/site/art";

const paragraphsLook = [
  { className: "reveal" },
  { className: "reveal" },
  { className: "reveal kicker" },
];

export function StorySection({ c }: { c: AboutContent["story"] }) {
  return (
    <section id="story">
      <div className="container">
        <span className="eyebrow reveal">{c.label}</span>
        <h2 className="sec-title reveal" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
        <div className="story-grid" style={{ marginTop: "40px" }}>
          <div className="story-text">
            <p className="reveal">
              {`${c.text} `}
              <b>{c.strong}</b>
              {` ${c.text2}`}
            </p>
            {c.paragraphs.map((item, i) => {
              const look = paragraphsLook[i % paragraphsLook.length];
              return (
                <p key={i} className={look.className}>
                  {item}
                </p>
              );
            })}
          </div>
          <div>
            <figure className="video-frame" id="videoFrame">
              <button
                className="play"
                type="button"
                data-video={videos.intro}
                aria-label={c.ariaLabel}
              >
                <PlayIcon width="26" height="26" />
              </button>
              <figcaption>{c.caption}</figcaption>
            </figure>
            <div className="timeline">
              {c.blocks.map((item, i) => (
                <div key={i} className="tl-item reveal">
                  <b>{item.strong}</b>
                  <small>{item.small}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
