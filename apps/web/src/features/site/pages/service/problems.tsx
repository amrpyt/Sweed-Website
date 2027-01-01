import type { CSSProperties } from "react";

/** الجمل اللي العميل بيقولها، على شكل رسايل في أول الصفحة. */
export function Problems({
  title,
  points,
}: {
  title: string;
  points: readonly string[];
}) {
  return (
    <div className="bz-h" data-m="0">
      <div className="bz-ph">
        <header>
          <small>{title}</small>
        </header>
        <ul>
          {points.map((point, i) => (
            <li key={point} style={{ "--i": `${i}` } as CSSProperties}>
              <b>{point}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
