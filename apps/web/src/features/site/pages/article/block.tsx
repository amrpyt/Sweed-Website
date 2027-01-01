import type { Block } from "@content/articles";
import { ForwardArrow, PlaySolid, RouteStar } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

/** حتة واحدة من تفاصيل المقال. x يعني بتظهر مع فتح التفاصيل. */
export function ArticleBlock({ block }: { block: Block }) {
  if ("p" in block) return <p className="x">{block.p}</p>;
  if ("h3" in block) return <h3 className="x">{block.h3}</h3>;
  if ("steps" in block)
    return (
      <ol className="x">
        {block.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    );
  if ("points" in block)
    return (
      <ul className="x">
        {block.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    );
  if ("quote" in block)
    return (
      <blockquote>
        <RouteStar className="st4" />
        <p>{block.quote}</p>
      </blockquote>
    );
  if ("note" in block)
    return (
      <aside className="rh">
        <span>
          <Icon name="beam" />
        </span>
        <div>
          <b>{block.note.title}</b>
          <p>{block.note.text}</p>
        </div>
      </aside>
    );
  if ("table" in block) return <Table {...block.table} />;
  if ("image" in block)
    return (
      <figure className="ri x">
        <Pic image={{ file: block.image, alt: "" }} loading="lazy" />
      </figure>
    );
  if ("video" in block)
    return (
      <figure className="ri rv x">
        <Pic image={{ file: block.video.image, alt: "" }} loading="lazy" />
        <button
          type="button"
          className="play"
          data-video={block.video.id ?? ""}
          aria-label={block.video.label}
        >
          <PlaySolid width="30" height="30" />
        </button>
        <figcaption>{block.video.caption}</figcaption>
      </figure>
    );
  if ("cases" in block)
    return (
      <div className="rc">
        {block.cases.map((item, i) => (
          <article key={i}>
            <span>
              <Icon name={item.icon} />
            </span>
            <b>{item.title}</b>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    );
  return (
    <div className="rl x0">
      <b>{block.links.title}</b>
      {block.links.items.map((item, i) => (
        <a key={i} href={item.href} target="_blank" rel="noreferrer">
          <Icon name="book" />
          <span>{item.label}</span>
          <ForwardArrow width="22" height="22" />
        </a>
      ))}
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <figure className="rt x0">
      <table>
        <thead>
          <tr>
            {head.map((title, i) => (
              <th key={i}>{title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, row) => (
            <tr key={row}>
              {cells.map((cell, i) => (
                <td key={i} data-l={head[i]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
