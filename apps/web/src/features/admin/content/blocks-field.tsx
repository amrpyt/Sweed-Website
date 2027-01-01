"use client";

import { useState } from "react";
import {
  kinds,
  MOST_BLOCKS,
  readWritten,
  type Kind,
  type Written,
} from "@content/articles/blocks";
import { ImageField } from "./image-field";

/** نص المقال حتة حتة: كل حتة بنوعها، وممكن تتحرك فوق وتحت أو تتشال. */
export function BlocksField(props: {
  piece: string;
  path: string;
  value: string;
  id: string;
  describedBy?: string;
  onChange: (value: string) => void;
}) {
  const { id } = props;
  const [kind, setKind] = useState<Kind>("p");
  /* رقم ثابت لكل حتة، عشان الكتابة والصورة اللي بترفع يفضلوا في مكانهم لو الترتيب اتغير. */
  const [keys, setKeys] = useState<number[]>([]);
  const blocks = readWritten(props.value) ?? [];
  const keyOf = (i: number) => keys[i] ?? -i - 1;
  const put = (next: Written[], order: number[]) => {
    setKeys(order);
    props.onChange(next.length ? JSON.stringify(next) : "");
  };
  const order = blocks.map((_, i) => keyOf(i));
  const change = (i: number, part: Partial<Written>) =>
    put(
      blocks.map((block, at) => (at === i ? { ...block, ...part } : block)),
      order,
    );
  const move = (i: number, to: number) => {
    const swap = <T,>(list: T[]) => {
      const next = [...list];
      [next[i], next[to]] = [next[to]!, next[i]!];
      return next;
    };
    put(swap(blocks), swap(order));
  };

  return (
    <div className="ad-blocks">
      {blocks.map((block, i) => {
        const { name, parts } = kinds[block.kind];
        const at = `الحتة رقم ${i + 1}، ${name}`;
        return (
          <fieldset key={keyOf(i)}>
            <legend>{`${i + 1}. ${name}`}</legend>
            {parts.map(({ key, label, note, most, rows, optional }) => {
              const box = `${id}:${i}:${key}`;
              const common = {
                id: box,
                value: block[key] ?? "",
                maxLength: most,
                "aria-describedby": note ? `${box}:note` : undefined,
              };
              return (
                <div key={key} className="ad-block-part">
                  <label htmlFor={box}>
                    {label}
                    {optional ? "، مش لازم" : ""}
                  </label>
                  {note ? <small id={`${box}:note`}>{note}</small> : null}
                  {key === "image" ? (
                    <ImageField
                      piece={props.piece}
                      path={props.path}
                      value={block.image ?? ""}
                      id={box}
                      onChange={(image) => change(i, { image })}
                    />
                  ) : rows ? (
                    <textarea
                      {...common}
                      rows={rows}
                      onChange={(event) =>
                        change(i, { [key]: event.target.value })
                      }
                    />
                  ) : (
                    <input
                      {...common}
                      dir={key === "video" ? "ltr" : undefined}
                      onChange={(event) =>
                        change(i, { [key]: event.target.value.trimStart() })
                      }
                    />
                  )}
                </div>
              );
            })}
            <div className="ad-buttons">
              <button
                type="button"
                className="ad-link"
                disabled={i === 0}
                aria-label={`طلع ${at} لفوق`}
                onClick={() => move(i, i - 1)}
              >
                لفوق
              </button>
              <button
                type="button"
                className="ad-link"
                disabled={i === blocks.length - 1}
                aria-label={`نزل ${at} لتحت`}
                onClick={() => move(i, i + 1)}
              >
                لتحت
              </button>
              <button
                type="button"
                className="ad-link"
                aria-label={`شيل ${at}`}
                onClick={() =>
                  put(blocks.toSpliced(i, 1), order.toSpliced(i, 1))
                }
              >
                شيلها
              </button>
            </div>
          </fieldset>
        );
      })}
      {blocks.length < MOST_BLOCKS ? (
        <div className="ad-buttons">
          <select
            id={id}
            value={kind}
            aria-describedby={props.describedBy}
            onChange={(event) => setKind(event.target.value as Kind)}
          >
            {Object.entries(kinds).map(([key, { name }]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="ad-button ad-button-line"
            onClick={() =>
              put([...blocks, { kind }], [...order, Math.max(0, ...order) + 1])
            }
          >
            ضيفها
          </button>
        </div>
      ) : null}
    </div>
  );
}
