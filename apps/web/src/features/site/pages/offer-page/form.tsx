"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type SubmitEvent,
} from "react";
import type { OfferPageText } from "@content/pages/offer-page";
import { privateLink, unrecorded } from "@/features/analytics/private";
import { HiddenField } from "@/features/requests/hidden-field";
import { requestOrigin } from "@/features/requests/origin";
import { normalisePhone } from "@/features/requests/phone";
import { requestKeys } from "@/features/requests/request-key";
import { FAILED_MESSAGE, sendRequest } from "@/features/requests/send";
import { Arrow, Whatsapp, Yes } from "./art";

type Status =
  | { at: "idle" | "sending" }
  | { at: "sent"; number: string; name: string }
  | { at: "failed"; whatsapp: string };

const fields = ["n", "t"] as const;
type Name = (typeof fields)[number];

/** اسم ورقم وسؤال واحد اختياري. الطلب بيروح على نفس اللوحة والسي ار ام، ومعاه العرض وكوده. */
export function OfferForm(props: {
  slug: string;
  head: ReactNode;
  question: string;
  options: string[];
  send: string;
  whatsapp: string;
  text: Pick<OfferPageText, "form" | "done" | "whatsapp">;
}) {
  const { form: say, done } = props.text;
  const [status, setStatus] = useState<Status>({ at: "idle" });
  const [wrong, setWrong] = useState<Name[]>([]);
  const openedAt = useRef(0);
  const thanks = useRef<HTMLDivElement>(null);
  const [keys] = useState(requestKeys);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status.at === "sent") thanks.current?.focus();
  }, [status.at]);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.at === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const bad = fields.filter((name) =>
      name === "n" ? value(name).length < 2 : !normalisePhone(value(name)),
    );
    setWrong(bad);
    if (bad[0]) {
      form.querySelector<HTMLInputElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setStatus({ at: "sending" });
    const marked = document.querySelectorAll<HTMLElement>(
      '[data-pain][aria-pressed="true"]',
    );
    const body = {
      form: "landing" as const,
      offer: props.slug,
      n: value("n"),
      t: value("t"),
      pains: [...marked].map((item) => item.dataset.pain!),
      option: value("option") || undefined,
      ...requestOrigin(),
    };
    const result = await sendRequest(
      { ...body, key: keys.for(body) },
      { openedAt: openedAt.current, website: value("website") },
    );
    if (!result.ok)
      return setStatus({ at: "failed", whatsapp: result.whatsapp });
    keys.done();
    setStatus({
      at: "sent",
      number: result.number,
      name: body.n.split(/\s+/)[0]!,
    });
  };

  if (status.at === "sent")
    return (
      <div className="done" tabIndex={-1} ref={thanks} {...unrecorded}>
        <span className="ok">
          <Yes />
        </span>
        <h3>
          {done.title} {status.name}
        </h3>
        <p>{done.text}</p>
        <p>
          {done.number} <bdi>{status.number}</bdi>
        </p>
        <a
          className="btn wa"
          href={props.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{props.text.whatsapp}</span>
          <Whatsapp />
        </a>
      </div>
    );

  const field = (name: Name) => ({
    name,
    "aria-invalid": wrong.includes(name) || undefined,
    "aria-describedby": wrong.includes(name) ? `offer-${name}` : undefined,
    onInput: () => setWrong((now) => now.filter((item) => item !== name)),
  });
  const error = (name: Name, text: string) =>
    wrong.includes(name) ? (
      <small className="er" id={`offer-${name}`} role="alert">
        {text}
      </small>
    ) : null;

  return (
    <form noValidate onSubmit={submit} {...unrecorded}>
      {props.head}
      <label>
        {say.name.label}
        <input type="text" autoComplete="name" maxLength={80} {...field("n")} />
        {error("n", say.name.wrong)}
      </label>
      <label>
        {say.phone.label}
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={40}
          placeholder="01000000000"
          {...field("t")}
        />
        {error("t", say.phone.wrong)}
      </label>
      {props.options.length ? (
        <fieldset>
          <legend>{props.question}</legend>
          <div className="op">
            {props.options.map((option) => (
              <label key={option}>
                <input type="radio" name="option" value={option} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <HiddenField />
      <button
        className="btn"
        type="submit"
        aria-disabled={status.at === "sending" || undefined}
      >
        <span>{status.at === "sending" ? say.sending : props.send}</span>
        <Arrow />
      </button>
      {status.at === "failed" ? (
        <>
          <small className="er" role="alert">
            {FAILED_MESSAGE}
          </small>
          <a className="btn wa" {...privateLink(status.whatsapp)}>
            <span>{say.retry}</span>
            <Whatsapp />
          </a>
        </>
      ) : null}
      <p className="ag">
        {say.consent}
        <br />
        <a href="/privacy">{say.privacy}</a>
      </p>
      <div className="or">
        <a href={props.whatsapp} target="_blank" rel="noopener noreferrer">
          <Whatsapp />
          {say.or}
        </a>
      </div>
    </form>
  );
}
