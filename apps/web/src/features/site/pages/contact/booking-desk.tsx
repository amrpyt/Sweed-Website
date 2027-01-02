"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { ContactContent } from "@content/pages/contact";
import { privateLink, unrecorded } from "@/features/analytics/private";
import { HiddenField } from "@/features/requests/hidden-field";
import { PlainActionParts } from "@/features/site/action-parts";
import { BackArrow, RouteStar } from "@/features/site/art";
import { BookingLetter } from "./booking-letter";
import { ChoiceSteps, DetailsStep, TimeStep } from "./booking-questions";
import { useBooking } from "./use-booking";

/** أول 4 أيام شغل من بكرة. الجمعة إجازة. */
function nextDays() {
  const days: { value: string; label: string }[] = [];
  for (let ahead = 1; days.length < 4; ahead++) {
    const date = new Date(Date.now() + ahead * 864e5);
    const day = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Cairo",
    }).format(date);
    if (new Date(`${day}T12:00:00Z`).getUTCDay() === 5) continue;
    days.push({
      value: day,
      label: date
        .toLocaleDateString("ar-EG-u-nu-latn", {
          weekday: "long",
          day: "numeric",
          month: "long",
          timeZone: "Africa/Cairo",
        })
        .replace("،", ""),
    });
  }
  return days;
}

/** الساعات المحجوزة في اليوم، لما حجز المواعيد المباشر يتفتح بس. */
function useBusyHours(live: boolean, day?: string) {
  const [busy, setBusy] = useState<{ day?: string; hours: string[] }>({
    hours: [],
  });
  useEffect(() => {
    if (!live || !day) return;
    const control = new AbortController();
    fetch(`/api/requests/busy?day=${day}`, { signal: control.signal })
      .then((response) => response.json() as Promise<{ hours?: string[] }>)
      .then(({ hours = [] }) => setBusy({ day, hours }))
      .catch(() => {
        /* السيرفر بيراجع الميعاد تاني وقت الحفظ. */
      });
    return () => control.abort();
  }, [live, day]);
  return busy.day === day ? busy.hours : [];
}

type Props = {
  c: ContactContent["booking"];
  live: boolean;
  dove: ReactNode;
  street: ReactNode;
};

export function BookingDesk({ c, live, dove, street }: Props) {
  const booking = useBooking(c);
  const { step, last, status, failure } = booking;
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  /* الأيام بتتحسب في المتصفح عشان الصفحة المحفوظة ما تعرضش يوم قديم. */
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setDays(nextDays()), []);
  const busy = useBusyHours(live, booking.answers.picks.day?.value);
  const sent = status.at === "sent";
  const mark = (i: number) => {
    if (sent || i < step) return "ok";
    return i === step ? "now" : undefined;
  };

  return (
    <div className="kf-g" {...unrecorded}>
      <form
        className="kf-f"
        id="kForm"
        noValidate
        onSubmit={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (
            event.key !== "Enter" ||
            !(event.target as Element).matches("input")
          )
            return;
          event.preventDefault();
          booking.next();
        }}
      >
        <ol className="kf-p" aria-hidden="true">
          {Array.from({ length: last + 1 }, (_, i) => (
            <li key={i} className={mark(i)}>
              <RouteStar className="st4" />
            </li>
          ))}
        </ol>
        <p className="kf-n" aria-live="polite">
          {`${c.stepWord} `}
          <span id="kNum">{step + 1}</span>
          {` ${c.stepsOf}`}
        </p>
        <div className="kf-s" inert={sent}>
          <ChoiceSteps c={c} booking={booking} />
          <DetailsStep c={c} booking={booking} />
          <TimeStep c={c} booking={booking} days={days} busy={busy} />
        </div>
        <HiddenField />
        <p className="kf-e" role="alert">
          {failure.message}
        </p>
        <div className="kf-b">
          <button
            type="button"
            className="kf-r"
            id="kBack"
            hidden={!step || sent}
            onClick={booking.back}
          >
            <BackArrow width="22" height="22" />
            {c.back}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            id="kNext"
            hidden={sent}
            aria-disabled={status.at === "sending" || undefined}
            onClick={booking.next}
          >
            <PlainActionParts>
              {status.at === "sending"
                ? c.sending
                : step === last
                  ? c.send
                  : c.next}
            </PlainActionParts>
          </button>
        </div>
        {status.at === "failed" ? (
          <p style={{ marginBlockStart: 12 }}>
            <a className="kf-r" {...privateLink(status.whatsapp)}>
              {c.whatsapp}
            </a>
          </p>
        ) : null}
      </form>
      <div className={sent ? "kf-x sent" : "kf-x"}>
        <BookingLetter c={c} answers={booking.answers} dove={dove} />
        {street}
        <div className="kf-ok" hidden={!sent} role="status">
          <h3>{c.sentTitle}</h3>
          <p>{c.sentNote}</p>
          {sent ? (
            <p>
              {c.number} <bdi>{status.number}</bdi>
            </p>
          ) : null}
          <button
            type="button"
            className="kf-r"
            id="kAgain"
            onClick={booking.again}
          >
            {c.again}
          </button>
        </div>
      </div>
    </div>
  );
}
