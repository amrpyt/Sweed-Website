"use client";

import { useState, useTransition } from "react";
import { setHidden } from "./actions";

/** حالة الخدمة الجديدة على الموقع، وزرار إخفائها أو رجوعها. */
export function Visibility(props: {
  piece: string;
  slug: string;
  revision: number;
  published: boolean;
  hidden: boolean;
}) {
  const [asked, setAsked] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, start] = useTransition();
  const { hidden } = props;
  const state = !props.published
    ? "لسه ما اتنشرتش، والزوار مش شايفينها."
    : hidden
      ? "مخفية من الموقع. لو نشرت تعديل عليها هتظهر تاني."
      : "ظاهرة على الموقع.";
  return (
    <section className="ad-card">
      <p>
        {state} لينكها <bdi dir="ltr">{`/services/${props.slug}`}</bdi>
      </p>
      {props.published ? (
        <div className="ad-buttons">
          <button
            type="button"
            className={asked ? "ad-button" : "ad-button ad-button-line"}
            disabled={busy}
            onClick={() => {
              if (!hidden && !asked) return setAsked(true);
              start(async () => {
                const answer = await setHidden(
                  props.piece,
                  props.revision,
                  !hidden,
                );
                if (answer.error) setError(answer.error);
                else location.reload();
              });
            }}
          >
            {hidden
              ? "رجعها للموقع"
              : asked
                ? "متأكد، اخفيها"
                : "اخفيها من الموقع"}
          </button>
        </div>
      ) : null}
      {error ? <p className="ad-error">{error}</p> : null}
    </section>
  );
}
