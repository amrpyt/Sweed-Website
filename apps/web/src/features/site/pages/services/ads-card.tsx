import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { Cue } from "@/features/site/cue";

const buttonsLook = [
  { a: "#0f6b5c", b: "#f2b33d", a2: "#0f6b5c", b2: "#f2b33d" },
  { a: "#1f4e8c", b: "#ff7a45", a2: "#1f4e8c", b2: "#ff7a45" },
  { a: "#8c2f39", b: "#f0c9a4", a2: "#8c2f39", b2: "#f0c9a4" },
];

export function AdsCard({ c }: { c: ServicesContent["adsCard"] }) {
  return (
    <div className="wv w7">
      <svg viewBox="0 0 680 430" aria-hidden="true">
        <defs>
          <linearGradient id="w7s" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2f2f4" />
            <stop offset="1" stopColor="#ffeaf0" />
          </linearGradient>
        </defs>
        <rect width="680" height="430" rx="28" fill="url(#w7s)" />
        <circle cx="560" cy="92" r="40" fill="#fff" opacity=".8" />
        <g fill="#fff" opacity=".75">
          <rect x="20" y="170" width="70" height="190" />
          <rect x="98" y="120" width="60" height="240" />
          <rect x="316" y="190" width="64" height="170" />
          <rect x="590" y="160" width="70" height="200" />
        </g>
        <rect y="352" width="680" height="78" fill="#ccccce" />
        <path
          d="M0 394h680"
          stroke="#fff"
          strokeWidth="5"
          strokeDasharray="34 26"
        />
        <g className="g7" data-g="0">
          <path d="M88 214v140M196 214v140" stroke="#6b5a86" strokeWidth="9" />
          <rect x="34" y="62" width="216" height="152" rx="12" fill="#fff" />
          <rect
            x="42"
            y="70"
            width="200"
            height="136"
            rx="8"
            fill="var(--k1)"
          />
          <path
            d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
            transform="translate(142 116) scale(0.42)"
            fill="var(--k2)"
          />
          <text x="142" y="176" fontSize="29" textAnchor="middle" fill="#fff">
            {c.text}
          </text>
        </g>
        <g className="g7">
          <rect x="402" y="160" width="176" height="196" rx="6" fill="#fff" />
          <rect
            x="394"
            y="136"
            width="192"
            height="52"
            rx="8"
            fill="var(--k1)"
          />
          <path
            d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
            transform="translate(558 162) scale(0.24)"
            fill="var(--k2)"
          />
          <text x="476" y="172" fontSize="25" textAnchor="middle" fill="#fff">
            {c.text2}
          </text>
          <path
            d="M402 188h176v16q-14.700 13-29.330 0-14.700 13-29.330 0-14.700 13-29.330 0-14.700 13-29.330 0-14.700 13-29.330 0-14.700 13-29.330 0z"
            fill="var(--k2)"
          />
          <rect x="418" y="224" width="82" height="84" rx="6" fill="#f5f5f7" />
          <rect
            x="516"
            y="224"
            width="46"
            height="132"
            rx="6"
            fill="var(--k1)"
          />
        </g>
        <g className="g7 van">
          <path
            d="M196 304q0-12 12-12h150q12 0 22 11l30 33q9 9 9 22v24H196z"
            fill="#fff"
          />
          <path d="M196 340h223v42H196z" fill="var(--k1)" />
          <path d="M196 330h223v10H196z" fill="var(--k2)" />
          <path d="M352 303h10q8 0 14 7l23 25h-47z" fill="#bfd3ea" />
          <text
            x="272"
            y="325"
            fontSize="23"
            textAnchor="middle"
            fill="var(--k1)"
          >
            {c.text3}
          </text>
          <circle cx="240" cy="384" r="21" fill="#261b3e" />
          <circle cx="240" cy="384" r="9" fill="#f2f2f4" />
          <circle cx="374" cy="384" r="21" fill="#261b3e" />
          <circle cx="374" cy="384" r="9" fill="#f2f2f4" />
        </g>
        <g className="g7" transform="translate(596 262)">
          <path d="M0 22h58l5 92H-5z" fill="var(--k1)" />
          <path
            d="M15 22c0-24 28-24 28 0"
            fill="none"
            stroke="var(--k2)"
            strokeWidth="5"
          />
          <path
            d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
            transform="translate(29 66) scale(0.4)"
            fill="var(--k2)"
          />
        </g>
      </svg>
      <Cue say="color" />
      <div className="w7-c" role="group" aria-label={c.ariaLabel}>
        <span>{c.label}</span>
        <button
          type="button"
          style={{ "--a": "#33264f", "--b": "#ed2062" } as CSSProperties}
          data-a="#33264f"
          data-b="#ed2062"
          aria-label={c.ariaLabel2}
          className="on"
        />
        {c.buttons.map((item, i) => {
          const look = buttonsLook[i % buttonsLook.length];
          return (
            <button
              key={i}
              type="button"
              style={{ "--a": look.a, "--b": look.b } as CSSProperties}
              data-a={look.a2}
              data-b={look.b2}
              aria-label={item}
            />
          );
        })}
      </div>
    </div>
  );
}
