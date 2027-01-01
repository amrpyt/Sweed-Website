"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { ContactContent } from "@content/pages/contact";
import { requestOrigin } from "@/features/requests/origin";
import { normalisePhone } from "@/features/requests/phone";
import { requestKeys } from "@/features/requests/request-key";
import type { RequestInput } from "@/features/requests/schema";
import { FAILED_MESSAGE, sendRequest } from "@/features/requests/send";
import { $, goTo } from "@/features/site/behaviors/core";

type Content = ContactContent["booking"];
type BookingRequest = Extract<RequestInput, { form: "booking" }>;
export type QuestionKey = "need" | "pain" | "sec" | "stg" | "goal" | "who";
export type DetailKey = "n" | "m" | "a" | "msg";
export type PickKey = "day" | "hour" | "place";

export type Choice = { option: number; pack?: number; text: string };
export type Pick = { value: string; letter: string };
type Failure = { message: string; field?: string };
type Status =
  | { at: "writing" | "sending" }
  | { at: "sent"; number: string }
  | { at: "failed"; whatsapp: string };

const EMPTY = {
  choices: {} as Partial<Record<QuestionKey, Choice>>,
  details: { n: "", m: "", a: "", msg: "" } as Record<DetailKey, string>,
  picks: {} as Partial<Record<PickKey, Pick>>,
  agree: false,
};
export type Answers = typeof EMPTY;

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** حالة فورم الحجز كلها: الخطوة، والإجابات، والتحقق، والإرسال. */
export function useBooking(c: Content) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [failure, setFailure] = useState<Failure>({ message: "" });
  const [status, setStatus] = useState<Status>({ at: "writing" });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(0);
  const [keys] = useState(requestKeys);
  const last = c.questions.length + 1;

  useEffect(() => {
    openedAt.current = Date.now();
    return () => clearTimeout(timer.current);
  }, []);

  /* جاي من صفحة خدمة جديدة، فاختيارها بيبقى متعلم والزائر يقدر يغيره. */
  const needs = c.questions.find(({ key }) => key === "need")!.options;
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("service");
    const option = needs.findIndex(
      (item) => "slug" in item && item.slug === asked,
    );
    if (option < 0) return;
    const need = { option, text: "" };
    const soon = setTimeout(() =>
      setAnswers((old) =>
        old.choices.need ? old : { ...old, choices: { ...old.choices, need } },
      ),
    );
    return () => clearTimeout(soon);
  }, [needs]);

  const clear = () => setFailure({ message: "" });
  const show = (next: number) => {
    clearTimeout(timer.current);
    flushSync(() => {
      setStep(next);
      clear();
    });
  };
  /* لو أول الفورم برة الشاشة، الزائر بينزل عليه. */
  const keepInView = () => {
    const form = $("#kForm");
    if (!form) return;
    const { top } = form.getBoundingClientRect();
    if (top < 0 || top > innerHeight * 0.6) goTo(form, calm());
  };
  const forward = (next: number) => {
    show(next);
    $("#kForm .kq.on legend")?.focus({ preventScroll: true });
    keepInView();
  };
  const forwardSoon = (from: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => forward(from + 1), calm() ? 0 : 420);
  };

  const choose = (name: QuestionKey, option: number) => {
    clearTimeout(timer.current);
    clear();
    const at = c.questions.findIndex((item) => item.key === name);
    const picked = c.questions[at]!.options[option]!;
    flushSync(() =>
      setAnswers((old) => ({
        ...old,
        choices: {
          ...old.choices,
          [name]: {
            option,
            text: old.choices[name]?.text ?? "",
            pack: "packages" in picked ? undefined : old.choices[name]?.pack,
          },
        },
      })),
    );
    if ("other" in picked) $(`#kForm [name="${name}_t"]`)?.focus();
    else if (!("packages" in picked)) forwardSoon(at);
  };
  const choosePackage = (name: QuestionKey, pack: number) => {
    clear();
    setAnswers((old) => ({
      ...old,
      choices: { ...old.choices, [name]: { ...old.choices[name]!, pack } },
    }));
    forwardSoon(step);
  };
  const writeOther = (name: QuestionKey, text: string) => {
    clear();
    setAnswers((old) => ({
      ...old,
      choices: { ...old.choices, [name]: { ...old.choices[name]!, text } },
    }));
  };
  const writeDetail = (name: DetailKey, text: string) => {
    clear();
    setAnswers((old) => ({
      ...old,
      details: { ...old.details, [name]: text },
    }));
  };
  const pick = (name: PickKey, value: Pick) => {
    clear();
    setAnswers((old) => ({ ...old, picks: { ...old.picks, [name]: value } }));
  };
  const setAgree = (agree: boolean) => {
    clear();
    setAnswers((old) => ({ ...old, agree }));
  };

  /** أول حاجة ناقصة في الخطوة الحالية. */
  const missing = (): Failure | null => {
    const { choices, details, picks, agree } = answers;
    const question = c.questions[step];
    if (question) {
      const choice = choices[question.key];
      if (!choice) return { message: c.errors.choice };
      const option = question.options[choice.option]!;
      if ("packages" in option && choice.pack === undefined)
        return { message: c.errors.pack };
      if ("other" in option && !choice.text.trim())
        return { message: c.errors.other, field: `${question.key}_t` };
      return null;
    }
    if (step < last) {
      if (details.n.trim().length < 2)
        return { message: c.errors.name, field: "n" };
      if (!normalisePhone(details.m))
        return { message: c.errors.phone, field: "m" };
      if (details.a.trim().length < 2)
        return { message: c.errors.activity, field: "a" };
      return null;
    }
    for (const name of ["day", "hour", "place"] as const)
      if (!picks[name]) return { message: c.errors[name] };
    return agree ? null : { message: c.errors.agree };
  };

  const fail = (reason: Failure) => {
    setFailure(reason);
    if (reason.field) $(`#kForm [name="${reason.field}"]`)?.focus();
  };

  const request = (): BookingRequest => {
    const { choices, details, picks } = answers;
    const answer = (name: QuestionKey) => {
      const { options } = c.questions.find((item) => item.key === name)!;
      const { option, pack, text } = choices[name]!;
      const picked = options[option]!;
      if ("packages" in picked)
        return { shown: picked.label, pack: picked.packages[pack!]!.label };
      return "other" in picked
        ? { shown: picked.label, text: text.trim() }
        : { shown: picked.label };
    };
    const body = {
      form: "booking" as const,
      need: answer("need"),
      pain: answer("pain"),
      sec: answer("sec"),
      stg: answer("stg"),
      goal: answer("goal"),
      who: answer("who"),
      n: details.n.trim(),
      m: details.m.trim(),
      a: details.a.trim(),
      msg: details.msg.trim() || undefined,
      day: picks.day!.value,
      hour: picks.hour!.value,
      place: picks.place!.value,
      agree: true as const,
      ...requestOrigin(),
    };
    return { ...body, key: keys.for(body) };
  };

  const send = async () => {
    clear();
    setStatus({ at: "sending" });
    const website = $<HTMLInputElement>('#kForm [name="website"]')?.value ?? "";
    const result = await sendRequest(request(), {
      openedAt: openedAt.current,
      website,
    });
    if (!result.ok) {
      if (result.taken) {
        setStatus({ at: "writing" });
        setAnswers((old) => ({
          ...old,
          picks: { ...old.picks, hour: undefined },
        }));
        return fail({ message: c.errors.taken });
      }
      setStatus({ at: "failed", whatsapp: result.whatsapp });
      return fail({ message: FAILED_MESSAGE });
    }
    keys.done();
    flushSync(() => setStatus({ at: "sent", number: result.number }));
    if (innerWidth < 1001) goTo($(".kf-x")!, calm());
  };

  const next = () => {
    if (status.at === "sending" || status.at === "sent") return;
    const reason = missing();
    if (reason) return fail(reason);
    if (step < last) return forward(step + 1);
    void send();
  };
  const back = () => {
    show(step - 1);
    keepInView();
  };
  const again = () => {
    flushSync(() => {
      setAnswers(EMPTY);
      setStatus({ at: "writing" });
    });
    show(0);
    goTo($(".kf")!, calm());
  };

  return {
    step,
    last,
    answers,
    failure,
    status,
    choose,
    choosePackage,
    writeOther,
    writeDetail,
    pick,
    setAgree,
    next,
    back,
    again,
  };
}

export type Booking = ReturnType<typeof useBooking>;
