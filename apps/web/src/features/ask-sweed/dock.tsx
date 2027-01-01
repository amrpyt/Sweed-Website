"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { whatsappLink } from "@content/company";
import type { shell } from "@content/shell";
import { privateLink, unrecorded } from "@/features/analytics/private";
import { AskStar, CloseIcon, SendIcon } from "./glyphs";
import type { Option, Reply } from "./engine";

type Message = {
  me?: boolean;
  text: string;
  options?: Option[];
  asked?: string;
};
type Engine = typeof import("./engine");

const SAVED = "sweed:ask";
const isPhone = () => innerWidth < 700;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const pageFor = (to: string) =>
  to === "book"
    ? "/contact"
    : to.startsWith("s:")
      ? `/services/${to.slice(2)}`
      : `/${to.slice(2)}`;

/** المحادثة بتكمل لما الزائر يفتح صفحة تانية، وبتتمسح لما يقفل التاب. */
function readSaved(): { log: Message[]; open: boolean } {
  try {
    return JSON.parse(sessionStorage.getItem(SAVED) ?? "") as {
      log: Message[];
      open: boolean;
    };
  } catch {
    return { log: [], open: false };
  }
}

export function ChatDock({
  text,
  pageName,
  catalog,
  ask,
}: {
  text: typeof shell.dock;
  pageName?: string;
  catalog: string;
  ask: boolean;
}) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<Message[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [restored, setRestored] = useState(false);
  const [fresh, setFresh] = useState(-1);
  const dock = useRef<HTMLElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const messages = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const chat = whatsappLink(
    pageName ? `${text.fromPage} ${pageName}` : text.fromSite,
  );

  const show = async (focus: boolean) => {
    const loaded = engine ?? (await import("./engine"));
    setEngine(loaded);
    setLog((now) => (now.length ? now : [loaded.greeting]));
    setOpen(true);
    if (focus && !isPhone())
      requestAnimationFrame(() =>
        input.current?.focus({ preventScroll: true }),
      );
  };
  const hide = (focus: boolean) => {
    setOpen(false);
    /* على الموبايل الزرار مستخبي لحد ما اللوحة تتقفل، فالتركيز بيستنى الرسم. */
    if (focus)
      requestAnimationFrame(() =>
        launcher.current?.focus({ preventScroll: true }),
      );
  };

  /* الزراير بتصغر وإنت نازل، وبتختفي على الموبايل وإنت بتكتب في فورم. */
  useEffect(() => {
    const control = new AbortController();
    const { signal } = control;
    let last = scrollY;
    addEventListener(
      "scroll",
      () => {
        const moved = scrollY - last;
        if (Math.abs(moved) < 12) return;
        dock.current?.classList.toggle("min", moved > 0 && scrollY > 240);
        last = scrollY;
      },
      { passive: true, signal },
    );
    const field = (event: FocusEvent) => {
      const target = event.target as Element;
      return (
        target.matches?.(
          "input:not([type=checkbox]):not([type=radio]),textarea,select",
        ) && !dock.current?.contains(target)
      );
    };
    document.addEventListener(
      "focusin",
      (event) => dock.current?.classList.toggle("typing", field(event)),
      {
        signal,
      },
    );
    document.addEventListener(
      "focusout",
      (event) => field(event) && dock.current?.classList.remove("typing"),
      { signal },
    );
    return () => {
      control.abort();
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!ask) return;
    const saved = readSaved();
    const id = setTimeout(() => {
      setLog(saved.log);
      setRestored(true);
      if (saved.open && saved.log.length && !isPhone())
        void import("./engine").then((loaded) => {
          setEngine(loaded);
          setOpen(true);
        });
    });
    return () => clearTimeout(id);
  }, [ask]);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(SAVED, JSON.stringify({ log, open }));
    } catch {
      /* التخزين مقفول عند الزائر، والمحادثة شغالة عادي. */
    }
  }, [log, open, restored]);

  useEffect(() => {
    const box = messages.current;
    if (!box || !open) return;
    if (waiting) {
      box.scrollTop = box.scrollHeight;
      return;
    }
    const replies = box.querySelectorAll<HTMLElement>(".sal-r:not(.me)");
    const reply = replies[replies.length - 1];
    if (!reply || log.length < 2) {
      box.scrollTop = 0;
      return;
    }
    const before = reply.previousElementSibling as HTMLElement | null;
    const top =
      (before?.classList.contains("me") ? before : reply).offsetTop - 14;
    box.scrollTo({
      top: Math.max(0, top),
      behavior: calm() ? "auto" : "smooth",
    });
  }, [log, waiting, open]);

  /* min وtyping وon كلهم على نفس العنصر من برة React، عشان ما يمسحوش بعض. */
  useEffect(() => {
    dock.current?.classList.toggle("on", open);
    if (!open) return;
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && hide(true);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  const answer = (asked: string, id: string) => {
    if (waiting || !engine) return;
    setFresh(log.length);
    setLog((now) => [...now, { me: true, text: asked }]);
    setWaiting(true);
    timer.current = setTimeout(
      () => {
        const reply: Reply = engine.replyFor(id);
        setLog((now) => [...now, { ...reply, asked }]);
        setWaiting(false);
      },
      calm() ? 60 : 620,
    );
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = input.current?.value.trim();
    if (!value || waiting || !engine) return;
    input.current!.value = "";
    answer(value, engine.findAnswer(value));
  };

  const last = log[log.length - 1];

  return (
    <aside className="sal" id="sal" ref={dock} aria-label={text.label}>
      <div className="sal-d">
        {ask ? (
          <button
            type="button"
            className="sal-b"
            aria-expanded={open}
            aria-controls="sal-p"
            ref={launcher}
            onClick={() => (open ? hide(true) : void show(true))}
          >
            <AskStar className="sal-s" />
            <span>{text.ask}</span>
          </button>
        ) : null}
        <a
          className="sal-w"
          href={chat}
          target="_blank"
          rel="noreferrer"
          aria-label={text.whatsappLabel}
        >
          <i className="fab fa-whatsapp" aria-hidden="true" />
          <span>{text.whatsapp}</span>
        </a>
      </div>
      {ask ? (
        <section
          className="sal-p"
          id="sal-p"
          role="dialog"
          {...unrecorded}
          aria-label={text.ask}
          hidden={!open}
        >
          <header>
            <AskStar className="sal-n" />
            <div>
              <b>{text.ask}</b>
              <small>{text.about}</small>
            </div>
            <button
              type="button"
              className="sal-x"
              aria-label={text.close}
              onClick={() => hide(true)}
            >
              <CloseIcon />
            </button>
          </header>
          <div className="sal-m" aria-live="polite" tabIndex={0} ref={messages}>
            {log.map((message, i) => (
              <div
                key={i}
                className={message.me ? "sal-r me" : "sal-r"}
                style={
                  fresh >= 0 && i >= fresh ? undefined : { animation: "none" }
                }
              >
                <p>{message.text}</p>
              </div>
            ))}
            {waiting ? (
              <div className="sal-r wait">
                <p>
                  <AskStar title={text.typing} />
                </p>
              </div>
            ) : last?.options ? (
              <div className="sal-o">
                {last.options.map((option) =>
                  option.to.startsWith("AQ") ? (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => answer(option.label, option.to)}
                    >
                      {option.label}
                    </button>
                  ) : option.to === "wa" ? (
                    <a
                      key={option.label}
                      className="w"
                      {...privateLink(
                        whatsappLink(
                          `${text.asked} ${last.asked ?? option.label}`,
                        ),
                        true,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-whatsapp" aria-hidden="true" />
                      <span>{option.label}</span>
                    </a>
                  ) : (
                    <a
                      key={option.label}
                      {...(option.to === "catalog"
                        ? { href: catalog, target: "_blank", rel: "noreferrer" }
                        : {
                            href: pageFor(option.to),
                            onClick: () => isPhone() && hide(false),
                          })}
                    >
                      <OpenIcon />
                      <span>{option.label}</span>
                    </a>
                  ),
                )}
              </div>
            ) : null}
          </div>
          <form className="sal-f" onSubmit={submit}>
            <input
              ref={input}
              aria-label={text.inputLabel}
              placeholder={text.placeholder}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" aria-label={text.send}>
              <SendIcon />
            </button>
          </form>
          <a className="sal-h" href={chat} target="_blank" rel="noreferrer">
            <i className="fab fa-whatsapp" aria-hidden="true" />
            {text.human}
          </a>
        </section>
      ) : null}
    </aside>
  );
}

function OpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 17L7 7M17 7H7v10" />
    </svg>
  );
}
