"use client";

import { useState } from "react";
import type { OfferPageText } from "@content/pages/offer-page";
import type { ReactNode } from "react";
import { Yes } from "./art";

/** المشاكل اللي الزائر بيعلم عليها. الفورم بيقرا المتعلم عليه من الصفحة وقت الإرسال. */
export function Pains({
  items,
  text,
}: {
  items: { text: string; icon: ReactNode }[];
  text: OfferPageText["pains"];
}) {
  const [marked, setMarked] = useState<number[]>([]);
  const toggle = (i: number) =>
    setMarked((now) =>
      now.includes(i) ? now.filter((item) => item !== i) : [...now, i],
    );
  return (
    <>
      <ul className="pains">
        {items.map((item, i) => (
          <li key={item.text}>
            <button
              type="button"
              aria-pressed={marked.includes(i)}
              data-pain={item.text}
              onClick={() => toggle(i)}
            >
              {item.icon}
              <span>{item.text}</span>
              <i>
                <Yes />
              </i>
            </button>
          </li>
        ))}
      </ul>
      <p className="say" role="status">
        {marked.length ? (
          <>
            {text.picked}{" "}
            <b>
              {marked.length} {text.of} {items.length}
            </b>
            ، {text.after}
          </>
        ) : (
          text.before
        )}
      </p>
    </>
  );
}
