"use client";

import { useState, useTransition } from "react";
import { restore } from "./actions";

export type Version = {
  version: number;
  by: string;
  when: string;
  note: string;
  changes: string[];
};

export function Versions(props: {
  piece: string;
  revision: number;
  current: number;
  versions: Version[];
}) {
  const [asked, setAsked] = useState<number>();
  const [error, setError] = useState<string>();
  const [busy, start] = useTransition();
  return (
    <section className="ad-card">
      <h2>النسخ</h2>
      <p>الرجوع بيتنشر على طول كنسخة جديدة، والنسخ اللي بعده بتفضل موجودة.</p>
      {error ? <p className="ad-error">{error}</p> : null}
      <ul className="ad-list">
        {props.versions.map((item) => (
          <li key={item.version}>
            <div>
              {item.version ? `نسخة ${item.version}` : "الكلام الأصلي"}
              {item.note ? `، ${item.note}` : ""}
              <small>{[item.by, item.when].filter(Boolean).join("، ")}</small>
              {item.changes.length ? (
                <details>
                  <summary>اتغير {item.changes.length}</summary>
                  <ul>
                    {item.changes.map((change, i) => (
                      <li key={i}>{change}</li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </div>
            {item.version === props.current ? (
              <span className="ad-tag" data-state="on">
                على الموقع
              </span>
            ) : (
              <button
                type="button"
                className={
                  asked === item.version
                    ? "ad-button"
                    : "ad-button ad-button-line"
                }
                disabled={busy}
                onClick={() => {
                  if (asked !== item.version) return setAsked(item.version);
                  start(async () => {
                    const answer = await restore(
                      props.piece,
                      props.revision,
                      item.version,
                    );
                    if (answer.ok) location.reload();
                    else setError(answer.error);
                  });
                }}
              >
                {asked === item.version ? "متأكد، رجعها" : "رجع النسخة دي"}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
