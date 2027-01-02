"use client";

import { useState, useTransition } from "react";
import { setHidden } from "./actions";

const words = {
  service: {
    draft: "لسه ما اتنشرتش، والزوار مش شايفينها.",
    hidden: "مخفية من الموقع. لو نشرت تعديل عليها هتظهر تاني.",
    shown: "ظاهرة على الموقع.",
    link: "لينكها",
    back: "رجعها للموقع",
    hide: "اخفيها من الموقع",
    sure: "متأكد، اخفيها",
  },
  article: {
    draft: "لسه ما اتنشرش، والزوار مش شايفينه.",
    hidden: "مخفي من الموقع. لو نشرت تعديل عليه هيظهر تاني.",
    shown: "ظاهر على الموقع.",
    link: "لينكه",
    back: "رجعه للموقع",
    hide: "اخفيه من الموقع",
    sure: "متأكد، اخفيه",
  },
  offer: {
    draft: "لسه ما اتنشرتش، والزوار مش شايفينها.",
    hidden:
      "مخفية، واللي يفتح لينكها بيلاقي صفحة مش موجودة. لو نشرت تعديل عليها هتظهر تاني.",
    shown: "ظاهرة للي معاه اللينك. مش في القايمة ولا في جوجل.",
    link: "لينكها",
    back: "رجعها للموقع",
    hide: "اخفيها من الموقع",
    sure: "متأكد، اخفيها",
  },
};

/** حالة الخدمة أو المقال الجديد على الموقع، وزرار الإخفاء أو الرجوع. */
export function Visibility(props: {
  piece: string;
  kind: keyof typeof words;
  page: string;
  revision: number;
  published: boolean;
  hidden: boolean;
}) {
  const [asked, setAsked] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, start] = useTransition();
  const { hidden } = props;
  const say = words[props.kind];
  return (
    <section className="ad-card">
      <p>
        {!props.published ? say.draft : hidden ? say.hidden : say.shown}{" "}
        {say.link} <bdi dir="ltr">{props.page}</bdi>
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
            {hidden ? say.back : asked ? say.sure : say.hide}
          </button>
        </div>
      ) : null}
      {error ? <p className="ad-error">{error}</p> : null}
    </section>
  );
}
