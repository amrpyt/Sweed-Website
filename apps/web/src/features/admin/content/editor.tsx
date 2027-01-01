"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { mostLetters, type Field } from "@content/fields";
import { discardDraft, publish, saveDraft, type Saved } from "./actions";
import { labelOf, sectionsOf } from "./field-labels";

type Values = Record<string, string>;
export type EditorField = Field & { src?: string };

/** رفع صورة وشكلها الحالي. */
function ImageField(props: {
  piece: string;
  field: EditorField;
  value: string;
  id: string;
  onChange: (value: string) => void;
}) {
  const { field, value } = props;
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const upload = /^media\/([a-z0-9]{32})-/.exec(value)?.[1];
  const src = upload ? `/media/${upload}.webp` : field.src;

  const send = async (file?: File) => {
    if (!file) return;
    setState({ busy: true });
    const body = new FormData();
    body.set("file", file);
    body.set("piece", props.piece);
    body.set("path", field.path);
    const answer = (await fetch("/api/admin/images", { method: "POST", body })
      .then((response) => response.json())
      .catch(() => ({ error: "النت قطع. جرب تاني." }))) as {
      value?: string;
      error?: string;
    };
    setState({ error: answer.error });
    if (answer.value) props.onChange(answer.value);
  };

  return (
    <div className="ad-image">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- صورة صغيرة للمحرر بس
        <img src={src} alt="" loading="lazy" />
      ) : null}
      <input
        id={props.id}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        disabled={state.busy}
        onChange={(event) => void send(event.target.files?.[0])}
      />
      <small role="status">{state.busy ? "بترفع" : ""}</small>
      {state.error ? <p className="ad-error">{state.error}</p> : null}
    </div>
  );
}

function ApprovalField(props: {
  value: string;
  id: string;
  onChange: (value: string) => void;
}) {
  const [date = "", ...scope] = props.value.split(" ");
  const set = (day: string, text: string) =>
    props.onChange(day || text ? `${day} ${text}` : "");
  return (
    <div className="ad-pair">
      <input
        id={props.id}
        type="date"
        value={date}
        aria-label="تاريخ الموافقة"
        onChange={(event) => set(event.target.value, scope.join(" "))}
      />
      <input
        value={scope.join(" ")}
        maxLength={120}
        aria-label="موافق على إيه"
        placeholder="موافق على إيه، زي الموقع والسوشيال"
        onChange={(event) => set(date, event.target.value)}
      />
    </div>
  );
}

export function ContentEditor(props: {
  piece: string;
  fields: EditorField[];
  /** المسودة لو موجودة، وإلا المنشور. */
  values: Values;
  revision: number;
  hasDraft: boolean;
}) {
  const [values, setValues] = useState(props.values);
  const [saved, setSaved] = useState({
    values: props.values,
    revision: props.revision,
    draft: props.hasDraft,
  });
  const [result, setResult] = useState<Saved>({});
  const [search, setSearch] = useState("");
  const [busy, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const sections = useMemo(() => sectionsOf(props.fields), [props.fields]);
  const dirty = props.fields.some(
    ({ path }) => values[path] !== saved.values[path],
  );

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  /** النتيجة، ولو في خانة غلط بيفتح مكانها ويقف عندها. */
  const show = (answer: Saved) => {
    setResult(answer);
    const first = props.fields.find(({ path }) => answer.wrong?.[path])?.path;
    if (!first) return;
    setSearch("");
    requestAnimationFrame(() => {
      const input = form.current?.querySelector<HTMLElement>(
        `[id="f:${first}"]`,
      );
      input?.closest("details")?.setAttribute("open", "");
      input?.focus();
    });
  };
  const save = async () => {
    const answer = await saveDraft(props.piece, saved.revision, values);
    show(answer);
    if (answer.revision !== undefined)
      setSaved({ values, revision: answer.revision, draft: true });
    return answer.revision;
  };
  const go = () =>
    start(async () => {
      const revision = dirty ? await save() : saved.revision;
      if (revision === undefined) return;
      const answer = await publish(props.piece, revision);
      show(answer);
      if (answer.ok) setSaved({ values, revision: revision + 1, draft: false });
    });
  const discard = () =>
    start(async () => {
      const answer = await discardDraft(props.piece, saved.revision);
      if (answer.ok) location.reload();
      else setResult(answer);
    });

  const word = search.trim();
  return (
    <form
      ref={form}
      className="ad-editor"
      aria-busy={busy}
      onSubmit={(event) => {
        event.preventDefault();
        start(async () => void (await save()));
      }}
    >
      <div className="ad-bar">
        <input
          type="search"
          aria-label="دور على كلمة في الصفحة"
          placeholder="دور على كلمة في الصفحة"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="ad-buttons">
          <button
            className="ad-button ad-button-line"
            disabled={busy || !dirty}
          >
            احفظ مسودة
          </button>
          <a
            className="ad-button ad-button-line"
            href={`/api/admin/preview?piece=${encodeURIComponent(props.piece)}`}
            target="_blank"
          >
            عاين
          </a>
          <button
            type="button"
            className="ad-button"
            disabled={busy || (!dirty && !saved.draft)}
            onClick={go}
          >
            انشر
          </button>
          {saved.draft ? (
            <button
              type="button"
              className="ad-link"
              disabled={busy}
              onClick={discard}
            >
              الغي المسودة
            </button>
          ) : null}
        </div>
        <div aria-live="polite">
          {result.error ? <p className="ad-error">{result.error}</p> : null}
          {result.ok && !dirty ? <p className="ad-ok">{result.ok}</p> : null}
          {dirty ? (
            <p>في تعديل لسه ما اتحفظش. المعاينة بتوري آخر حاجة اتحفظت.</p>
          ) : null}
        </div>
      </div>

      {sections.map((section) => {
        const shown = word
          ? section.fields.filter(({ path, original }) =>
              `${values[path]} ${original}`.includes(word),
            )
          : section.fields;
        if (!shown.length) return null;
        const added = Boolean(section.fields[0]!.ask);
        const filled = section.fields.some(
          ({ path, type }) => type !== "choice" && values[path],
        );
        return (
          <details
            key={`${section.id}:${Boolean(word)}`}
            className="ad-card"
            open={
              Boolean(word) ||
              sections.length === 1 ||
              (added && section === sections[0])
            }
          >
            <summary>
              {section.title}
              <small>
                {added ? (filled ? "مكتوب" : "فاضي") : shown.length}
              </small>
            </summary>
            {shown.map((field) => {
              const { path, type, original, ask } = field;
              const most = mostLetters(field);
              const rows = ask?.lines ?? (ask?.long ? 3 : 0);
              const id = `f:${path}`;
              const value = values[path] ?? "";
              const change = (next: string) =>
                setValues((now) => ({ ...now, [path]: next }));
              const wrong = result.wrong?.[path];
              const common = {
                id,
                value,
                "aria-invalid": Boolean(wrong) || undefined,
                "aria-describedby": ask?.note ? `${id}:note` : undefined,
              };
              return (
                <div
                  key={path}
                  className="ad-field"
                  data-changed={(!ask && value !== original) || undefined}
                >
                  <label htmlFor={id}>
                    {labelOf(field)}
                    {ask?.needed ? "، لازم" : ""}
                  </label>
                  {ask?.note ? (
                    <small id={`${id}:note`}>{ask.note}</small>
                  ) : null}
                  {type === "image" ? (
                    <ImageField
                      piece={props.piece}
                      field={field}
                      value={value}
                      id={id}
                      onChange={change}
                    />
                  ) : type === "approval" ? (
                    <ApprovalField value={value} id={id} onChange={change} />
                  ) : ask?.choices ? (
                    <select
                      {...common}
                      onChange={(event) => change(event.target.value)}
                    >
                      {Object.entries(ask.choices).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  ) : type === "text" && (rows || original.length > 60) ? (
                    <textarea
                      {...common}
                      rows={
                        rows || Math.min(8, Math.ceil(original.length / 70) + 1)
                      }
                      maxLength={most}
                      onChange={(event) => change(event.target.value)}
                    />
                  ) : (
                    <input
                      {...common}
                      type={
                        type === "date"
                          ? "date"
                          : type === "link"
                            ? "url"
                            : "text"
                      }
                      inputMode={type === "number" ? "numeric" : undefined}
                      dir={
                        type === "link" || type === "video" ? "ltr" : undefined
                      }
                      maxLength={type === "text" ? most : undefined}
                      onChange={(event) => change(event.target.value)}
                    />
                  )}
                  {wrong ? <p className="ad-error">{wrong}</p> : null}
                  {ask && type === "image" && value ? (
                    <button
                      type="button"
                      className="ad-link"
                      onClick={() => change("")}
                    >
                      شيل الصورة
                    </button>
                  ) : null}
                  {!ask && value !== original ? (
                    <button
                      type="button"
                      className="ad-link"
                      onClick={() => change(original)}
                    >
                      رجع الأصلي
                      {type === "text" ? `: ${original.slice(0, 60)}` : ""}
                    </button>
                  ) : null}
                </div>
              );
            })}
          </details>
        );
      })}
    </form>
  );
}
