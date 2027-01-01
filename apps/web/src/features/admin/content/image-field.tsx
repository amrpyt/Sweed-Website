"use client";

import { useState } from "react";

/** رفع صورة وشكلها الحالي. */
export function ImageField(props: {
  piece: string;
  path: string;
  /** الصورة الأصلية لو الخانة ليها أصل. */
  original?: string;
  value: string;
  id: string;
  onChange: (value: string) => void;
}) {
  const { value } = props;
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const upload = /^media\/([a-z0-9]{32})-/.exec(value)?.[1];
  const src = upload ? `/media/${upload}.webp` : props.original;

  const send = async (file?: File) => {
    if (!file) return;
    setState({ busy: true });
    const body = new FormData();
    body.set("file", file);
    body.set("piece", props.piece);
    body.set("path", props.path);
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
