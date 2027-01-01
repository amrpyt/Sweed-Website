"use client";

import { useEffect, useState } from "react";
import type { shell } from "@content/shell";
import { PlainActionParts } from "@/features/site/action-parts";
import styles from "./consent.module.css";
import type { AnalyticsIds } from "./settings";
import { begin, choice, choose, forget, track } from "./track";

/** الضغطات اللي بتتحسب، من مكان واحد ومن غير ما كل زرار يعرف عن القياس. */
function onClick(event: MouseEvent) {
  const target = event.target as Element | null;
  const href = target?.closest?.("a")?.getAttribute("href") ?? "";
  if (href.includes("wa.me")) track("whatsapp_click");
  else if (href.startsWith("tel:")) track("call_click");
  else if (target?.closest?.("[data-pick]")) track("offer_open");
}

export function Consent({
  ids,
  text,
}: {
  ids: AnalyticsIds;
  text: typeof shell.consent;
}) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    const start = () => {
      begin(ids);
      if (document.getElementById("booking")) track("booking_open");
    };
    const saved = choice();
    if (saved === "yes") start();
    const open = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("[data-consent]");
      if (!link) return;
      event.preventDefault();
      setAsking(true);
    };
    const frame = requestAnimationFrame(() => setAsking(!saved));
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("click", open);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("click", open);
    };
  }, [ids]);

  if (!asking) return null;

  const answer = (next: "yes" | "no") => {
    const before = choice();
    choose(next);
    setAsking(false);
    if (next === "yes") begin(ids);
    else if (before === "yes") {
      forget();
      /* السكريبت اللي اتحمل ما بيتشالش غير بفتح الصفحة من جديد. */
      location.reload();
    }
  };

  return (
    <section className={styles.bar} aria-label={text.label}>
      <p>{text.text}</p>
      <div>
        {(["yes", "no"] as const).map((option) => (
          <button
            key={option}
            type="button"
            className="btn btn-ghost"
            onClick={() => answer(option)}
          >
            <PlainActionParts>{text[option]}</PlainActionParts>
          </button>
        ))}
      </div>
    </section>
  );
}
