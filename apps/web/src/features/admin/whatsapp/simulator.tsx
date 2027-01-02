"use client";

import { useEffect, useRef, useState } from "react";
import flow from "@content/whatsapp-flow.json";
import { optionTitle, reminder, reply, summary, type Context, type Input, type Outgoing, type State } from "@/features/whatsapp/engine";
import { reasons } from "./reasons";

type Line = { mine: boolean; text: string; message?: Outgoing };

const bands = { review: "مراجعة مدير المبيعات", session: "عزومة على الجلسة", later: "لسه بدري" } as const;
/* أيام ثابتة للتجربة: التلات الضهر جوه المواعيد، والتلات بالليل براها. */
const times = { open: Date.parse("2027-01-05T10:00:00Z"), closed: Date.parse("2027-01-05T21:00:00Z") };
const slots = [
  { title: "السبت 12 ونص", date: "2027-01-09", hour: "12:30 م" },
  { title: "الأحد 4 العصر", date: "2027-01-10", hour: "4:00 م" },
];
const pages = flow.entry_from_page.map(({ page }) => page).filter((page) => !/[،]/.test(page) && !page.includes("الرئيسية"));

export function Simulator({ site, address }: { site: string; address: string }) {
  const [state, setState] = useState<State | null>(null);
  const [log, setLog] = useState<Line[]>([]);
  const [band, setBand] = useState<NonNullable<Context["band"]>>("review");
  const [time, setTime] = useState<keyof typeof times>("open");
  const [handover, setHandover] = useState<string>();
  const [words, setWords] = useState("");
  const end = useRef<HTMLLIElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [log]);

  const say = (input: Input, shown: string) => {
    const result = reply(state, input, { now: times[time], site, address, slots, band });
    setState(result.state);
    setHandover(result.handover && result.handover !== "more" ? result.handover : result.state.at === "human" ? handover : undefined);
    setLog((now) => [
      ...now,
      { mine: true, text: shown },
      ...result.send.map((message) => ({ mine: false, text: message.text, message })),
    ]);
  };
  const restart = () => {
    setState(null);
    setLog([]);
    setHandover(undefined);
  };
  const last = log.at(-1)?.message;
  const rows = last?.buttons ?? last?.list?.rows ?? [];

  return (
    <div className="ad-columns">
      <section className="ad-card">
        <ol className="ad-chat" aria-live="polite">
          {log.map((line, i) => (
            <li key={i} data-from={line.mine ? "client" : "bot"}>
              <p>{line.text}</p>
              {line.message?.link ? <a href={line.message.link.url}>{line.message.link.title}</a> : null}
            </li>
          ))}
          <li ref={end} className="ad-chat-end" aria-hidden="true" />
        </ol>
        {rows.length ? (
          <div className="ad-buttons">
            {rows.map((row) => (
              <button
                key={row.id}
                type="button"
                className="ad-button ad-button-line"
                onClick={() => say({ type: "choice", id: row.id }, optionTitle(state, row.id))}
              >
                <span>
                  {row.title}
                  {row.description ? <small>{row.description}</small> : null}
                </span>
              </button>
            ))}
          </div>
        ) : null}
        <form
          className="ad-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (!words.trim()) return;
            say({ type: "text", text: words }, words);
            setWords("");
          }}
        >
          <label>
            اكتب زي العميل
            <input value={words} maxLength={1000} onChange={(event) => setWords(event.target.value)} />
          </label>
          <div className="ad-buttons">
            <button className="ad-button">ابعت</button>
            <button type="button" className="ad-button ad-button-line" onClick={() => say({ type: "media" }, "صورة أو تسجيل")}>
              ابعت صورة
            </button>
            <button
              type="button"
              className="ad-button ad-button-line"
              disabled={!log.length}
              onClick={() => setLog((now) => [...now, { mine: false, text: reminder().text, message: reminder() }])}
            >
              عدت ساعتين
            </button>
            <button type="button" className="ad-button ad-button-line" onClick={restart}>
              من الأول
            </button>
          </div>
        </form>
      </section>
      <section className="ad-card ad-form">
        <label>
          العميل جاي من
          <select
            value=""
            onChange={(event) => {
              const text = `أهلا سويد، بكلمكم من صفحة ${event.target.value}`;
              say({ type: "text", text }, text);
            }}
          >
            <option value="">اختار صفحة</option>
            {pages.map((page) => (
              <option key={page}>{page}</option>
            ))}
          </select>
        </label>
        <label>
          الوقت
          <select value={time} onChange={(event) => setTime(event.target.value as keyof typeof times)}>
            <option value="open">جوه مواعيد الشغل</option>
            <option value="closed">برة المواعيد</option>
          </select>
        </label>
        <label>
          نتيجة الأسئلة
          <select value={band} onChange={(event) => setBand(event.target.value as typeof band)}>
            {Object.entries(bands).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <p>طريقة حساب النتيجة لسه ما اتحددتش، فالرد الحقيقي هيحول الكل لمراجعة مدير المبيعات.</p>
        {state ? (
          <>
            <h2>اللي هيوصل للفريق</h2>
            {handover ? (
              <p>
                <span className="ad-tag" data-state="test">
                  {reasons[handover]}
                </span>
              </p>
            ) : null}
            <p className="ad-summary">{summary(state, "+201000000000")}</p>
          </>
        ) : null}
      </section>
    </div>
  );
}
