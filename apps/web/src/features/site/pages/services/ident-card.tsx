import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { SwipeIcon } from "@/features/site/pages/services/art";
import { Cue } from "@/features/site/cue";

export function IdentCard({ c }: { c: ServicesContent["identCard"] }) {
  return (
    <div className="wv w4" style={{ "--p": "50" } as CSSProperties}>
      <Cue say="drag" />
      <div className="w4-b">
        <svg viewBox="0 0 640 440" aria-hidden="true">
          <rect width="640" height="440" fill="#f4f4f6" />
          <rect y="352" width="640" height="88" fill="#dbdbdd" />
          <g>
            <rect x="60" y="118" width="250" height="234" fill="#fff" />
            <rect x="60" y="86" width="250" height="62" rx="0" fill="#2f8f5b" />
            <text
              x="185"
              y="130"
              fontSize="36"
              textAnchor="middle"
              fill="#fff"
              style={{ fontFamily: "Times New Roman,serif" }}
            >
              {c.text}
            </text>
            <rect
              x="84"
              y="176"
              width="110"
              height="112"
              rx="6"
              fill="#cfe3d6"
            />
            <rect
              x="216"
              y="176"
              width="70"
              height="176"
              rx="6"
              fill="#2f8f5b"
              opacity=".85"
            />
            <path
              d="M60 148h250v18q-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0z"
              fill="#8fbf9f"
            />
          </g>
          <g transform="translate(350 210)">
            <path d="M0 26h96l8 142H-8z" fill="#c8372d" />
            <path
              d="M24 26c0-34 48-34 48 0"
              fill="none"
              stroke="#7b1f19"
              strokeWidth="6"
            />
            <text
              x="48"
              y="100"
              fontSize="24"
              textAnchor="middle"
              fill="#fff"
              style={{ fontFamily: "cursive" }}
            >
              {c.text2}
            </text>
          </g>
          <g transform="translate(486 84)">
            <rect width="104" height="186" rx="18" fill="#261b3e" />
            <rect x="7" y="9" width="90" height="168" rx="11" fill="#fff" />
            <rect x="7" y="9" width="90" height="62" rx="11" fill="#2b6cb0" />
            <text
              x="52"
              y="47"
              fontSize="17"
              textAnchor="middle"
              fill="#fff"
              style={{ fontFamily: "Courier New,monospace" }}
            >
              {c.text3}
            </text>
            <rect x="17" y="84" width="70" height="38" rx="7" fill="#d3e2f2" />
            <rect x="17" y="132" width="70" height="30" rx="7" fill="#2b6cb0" />
          </g>
          <g transform="translate(474 300)">
            <rect
              width="130"
              height="78"
              rx="2"
              fill="#fff"
              stroke="#d9d9db"
              strokeWidth="1.500"
            />
            <rect width="130" height="16" rx="0" fill="#d99a1c" />
            <text
              x="65"
              y="40"
              fontSize="20"
              textAnchor="middle"
              fill="#d99a1c"
              style={{ fontFamily: "Arial,sans-serif" }}
            >
              {c.text4}
            </text>
            <path
              d="M60 56h46M60 65h32"
              stroke="#cacacc"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <div className="w4-a">
          <svg viewBox="0 0 640 440" aria-hidden="true">
            <rect width="640" height="440" fill="#f7f7f9" />
            <rect y="352" width="640" height="88" fill="#efeff1" />
            <g>
              <rect x="60" y="118" width="250" height="234" fill="#fff" />
              <rect
                x="60"
                y="86"
                width="250"
                height="62"
                rx="8"
                fill="#33264f"
              />
              <g transform="translate(262 119) scale(1.15)">
                {Array.from({ length: 5 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="0"
                    cy="-11"
                    rx="6.500"
                    ry="11"
                    transform={`rotate(${i * 72})`}
                    fill="#ed2062"
                  />
                ))}
                <circle r="5" fill="#fff" />
              </g>
              <text
                x="166"
                y="130"
                fontSize="36"
                textAnchor="middle"
                fill="#fff"
                style={{ fontFamily: "inherit" }}
              >
                {c.text5}
              </text>
              <rect
                x="84"
                y="176"
                width="110"
                height="112"
                rx="6"
                fill="#fde3ec"
              />
              <rect
                x="216"
                y="176"
                width="70"
                height="176"
                rx="6"
                fill="#33264f"
                opacity=".85"
              />
              <path
                d="M60 148h250v18q-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0-15.600 14-31.250 0z"
                fill="#ed2062"
              />
            </g>
            <g transform="translate(350 210)">
              <path d="M0 26h96l8 142H-8z" fill="#33264f" />
              <path
                d="M24 26c0-34 48-34 48 0"
                fill="none"
                stroke="#ed2062"
                strokeWidth="6"
              />
              <g transform="translate(48 82) scale(1.3)">
                {Array.from({ length: 5 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="0"
                    cy="-11"
                    rx="6.500"
                    ry="11"
                    transform={`rotate(${i * 72})`}
                    fill="#ed2062"
                  />
                ))}
                <circle r="5" fill="#fff" />
              </g>
              <text
                x="48"
                y="132"
                fontSize="24"
                textAnchor="middle"
                fill="#fff"
                style={{ fontFamily: "inherit" }}
              >
                {c.text6}
              </text>
            </g>
            <g transform="translate(486 84)">
              <rect width="104" height="186" rx="18" fill="#261b3e" />
              <rect x="7" y="9" width="90" height="168" rx="11" fill="#fff" />
              <rect x="7" y="9" width="90" height="62" rx="11" fill="#33264f" />
              <g transform="translate(52 34) scale(0.8)">
                {Array.from({ length: 5 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="0"
                    cy="-11"
                    rx="6.500"
                    ry="11"
                    transform={`rotate(${i * 72})`}
                    fill="#ed2062"
                  />
                ))}
                <circle r="5" fill="#fff" />
              </g>
              <text
                x="52"
                y="63"
                fontSize="17"
                textAnchor="middle"
                fill="#fff"
                style={{ fontFamily: "inherit" }}
              >
                {c.text7}
              </text>
              <rect
                x="17"
                y="84"
                width="70"
                height="38"
                rx="7"
                fill="#fde3ec"
              />
              <rect
                x="17"
                y="132"
                width="70"
                height="30"
                rx="7"
                fill="#ed2062"
              />
            </g>
            <g transform="translate(474 300)">
              <rect
                width="130"
                height="78"
                rx="12"
                fill="#fff"
                stroke="#d9d9db"
                strokeWidth="1.500"
              />
              <rect width="34" height="78" rx="10" fill="#33264f" />
              <g transform="translate(17 40) scale(0.75)">
                {Array.from({ length: 5 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="0"
                    cy="-11"
                    rx="6.500"
                    ry="11"
                    transform={`rotate(${i * 72})`}
                    fill="#ed2062"
                  />
                ))}
                <circle r="5" fill="#fff" />
              </g>
              <text
                x="82"
                y="40"
                fontSize="20"
                textAnchor="middle"
                fill="#33264f"
                style={{ fontFamily: "inherit" }}
              >
                {c.text8}
              </text>
              <path
                d="M60 56h46M60 65h32"
                stroke="#cacacc"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
        <span className="g0">{c.label}</span>
        <span className="g1">{c.label2}</span>
        <i className="w4-h" aria-hidden="true">
          <SwipeIcon width="24" height="24" />
        </i>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          dir="ltr"
          aria-label={c.ariaLabel}
        />
      </div>
      <p>{c.text9}</p>
    </div>
  );
}
