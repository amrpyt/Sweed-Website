"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import type { OffersContent } from "@content/pages/offers";
import { privateLink, unrecorded } from "@/features/analytics/private";
import { requestOrigin } from "@/features/requests/origin";
import { normalisePhone } from "@/features/requests/phone";
import type { RequestInput } from "@/features/requests/schema";
import { FAILED_MESSAGE, sendRequest } from "@/features/requests/send";
import { HiddenField } from "@/features/requests/hidden-field";
import { PlainActionParts } from "@/features/site/action-parts";

type OfferRequest = Extract<RequestInput, { form: "offer" }>;
type Status =
  | { at: "idle" | "sending" }
  | { at: "sent"; number: string }
  | { at: "failed"; whatsapp: string };

export function OfferForm({ c }: { c: OffersContent["cta"] }) {
  const [status, setStatus] = useState<Status>({ at: "idle" });
  const [wrong, setWrong] = useState<string[]>([]);
  const openedAt = useRef(0);
  /* نفس المفتاح في كل محاولة لنفس الطلب، عشان ما يتسجلش مرتين. */
  const key = useRef("");
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.at === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const bad = [
      value("n").length > 1 ? "" : "n",
      normalisePhone(value("t")) ? "" : "t",
    ].filter(Boolean);
    setWrong(bad);
    if (bad[0]) {
      form.querySelector<HTMLInputElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setStatus({ at: "sending" });
    key.current ||= crypto.randomUUID();
    const result = await sendRequest(
      {
        form: "offer",
        o: value("o") as OfferRequest["o"],
        n: value("n"),
        t: value("t"),
        key: key.current,
        ...requestOrigin(),
      },
      { openedAt: openedAt.current, website: value("website") },
    );
    if (!result.ok)
      return setStatus({ at: "failed", whatsapp: result.whatsapp });
    key.current = "";
    form.reset();
    setStatus({ at: "sent", number: result.number });
  };

  return (
    <form
      className="cf"
      noValidate
      onSubmit={submit}
      data-picked={c.picked}
      {...unrecorded}
    >
      <label>
        {c.offer.label}
        <input name="o" readOnly placeholder={c.offer.placeholder} />
      </label>
      <label>
        {c.name.label}
        <input
          name="n"
          autoComplete="name"
          placeholder={c.name.placeholder}
          maxLength={80}
          aria-invalid={wrong.includes("n") || undefined}
        />
        {wrong.includes("n") ? (
          <small role="alert">{c.name.wrong}</small>
        ) : null}
      </label>
      <label>
        {c.phone.label}
        <input
          name="t"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={c.phone.placeholder}
          maxLength={40}
          aria-invalid={wrong.includes("t") || undefined}
        />
        {wrong.includes("t") ? (
          <small role="alert">{c.phone.wrong}</small>
        ) : null}
      </label>
      <HiddenField />
      <button
        type="submit"
        className="btn btn-primary"
        data-send=""
        aria-disabled={status.at === "sending" || undefined}
      >
        <PlainActionParts>
          {status.at === "sending" ? c.sending : c.send}
        </PlainActionParts>
      </button>
      {status.at === "sent" ? (
        <p role="status">
          {c.sent}
          <br />
          {c.number} <bdi>{status.number}</bdi>
        </p>
      ) : null}
      {status.at === "failed" ? (
        <>
          <small role="alert">{FAILED_MESSAGE}</small>
          <a className="btn btn-ghost" {...privateLink(status.whatsapp)}>
            <PlainActionParts>{c.label2}</PlainActionParts>
          </a>
        </>
      ) : null}
    </form>
  );
}
