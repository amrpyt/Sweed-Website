import { type CSSProperties } from "react";
import type { ServicesContent } from "@content/pages/services";
import { Cue } from "@/features/site/cue";
import { Shot, STAR } from "./shot";

const buttonsLook = [
  { a: "#0f6b5c", b: "#f2b33d", a2: "#0f6b5c", b2: "#f2b33d" },
  { a: "#1f4e8c", b: "#ff7a45", a2: "#1f4e8c", b2: "#ff7a45" },
  { a: "#8c2f39", b: "#f0c9a4", a2: "#8c2f39", b2: "#f0c9a4" },
];

export function AdsCard({ c }: { c: ServicesContent["adsCard"] }) {
  return (
    <div className="wv w7">
      {/* طريق وواجهة وعلبة حقيقيين، واسم المشروع ولونه بيتركبوا عليهم. */}
      <svg viewBox="0 0 680 430" aria-hidden="true">
        <defs>
          <linearGradient id="w7p" x1="0" x2="1">
            <stop offset="0" stopColor="#15101f" />
            <stop offset=".4" stopColor="#6d6480" />
            <stop offset="1" stopColor="#1a1426" />
          </linearGradient>
          <linearGradient id="w7f" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".3" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#120a22" stopOpacity=".42" />
          </linearGradient>
          <radialGradient id="w7l" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fff3d6" stopOpacity=".75" />
            <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="680" height="430" fill="#fff" />
        <Shot
          clip="w7a"
          at={[0, 0, 402, 430]}
          round={0}
          photo="service-advertising-01"
          view={[24, 0, 808, 864]}
        >
          <path d="M268 560v340h34V560zM576 574v326h34V574z" fill="url(#w7p)" />
          <g transform="matrix(.998 .04 0 1 96 246)">
            <rect x="-14" y="-14" width="694" height="368" fill="#0e0a18" />
            <rect x="-9" y="-9" width="684" height="358" fill="#3a3348" />
            <rect width="666" height="340" fill="var(--k1)" />
            <path
              d={STAR}
              transform="translate(333 104) scale(1.5)"
              fill="var(--k2)"
            />
            <text
              x="333"
              y="270"
              fontSize="104"
              textAnchor="middle"
              fill="#fff"
            >
              {c.text}
            </text>
            <rect width="666" height="340" fill="url(#w7f)" />
            {[84, 250, 416, 582].map((x) => (
              <g key={x}>
                <ellipse
                  cx={x}
                  cy="0"
                  rx="130"
                  ry="210"
                  fill="url(#w7l)"
                  clipPath="url(#w7c)"
                />
                <path
                  d={`M${x} -14v-26h-4v26z`}
                  fill="#0e0a18"
                  stroke="#0e0a18"
                  strokeWidth="4"
                />
                <rect
                  x={x - 20}
                  y="-48"
                  width="40"
                  height="11"
                  rx="5"
                  fill="#ffe9bd"
                />
              </g>
            ))}
            <clipPath id="w7c">
              <rect width="666" height="340" />
            </clipPath>
          </g>
        </Shot>
        <Shot
          clip="w7b"
          at={[410, 0, 270, 211]}
          round={0}
          photo="service-identity-01"
          view={[240, 20, 650, 508]}
        >
          <path
            className="wash"
            d="M178 0H480L886 139V366L178 242z"
            fill="var(--k1)"
          />
          <g transform="matrix(.978 .208 0 1 560 205)" className="lit">
            <path
              d={STAR}
              transform="translate(262 -8) scale(.7)"
              fill="var(--k2)"
            />
            <text x="-28" y="22" fontSize="80" textAnchor="middle" fill="#fff">
              {c.text2}
            </text>
          </g>
        </Shot>
        <Shot
          clip="w7d"
          at={[410, 219, 270, 211]}
          round={0}
          photo="service-identity-04"
          view={[395, 303, 290, 227]}
        >
          <g className="ink">
            <polygon
              points="440,331 589,427 577,524 434,428"
              fill="var(--k1)"
            />
            <polygon
              points="589,427 660,383 650,478 577,524"
              fill="var(--k2)"
            />
          </g>
          <g transform="matrix(.84 .54 -.06 .98 513 424)">
            <path
              d={STAR}
              transform="translate(0 -18) scale(.3)"
              fill="var(--k2)"
            />
            <text y="24" fontSize="24" textAnchor="middle" fill="#fff">
              {c.text3}
            </text>
          </g>
        </Shot>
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
