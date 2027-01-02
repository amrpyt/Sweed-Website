import { useId, type CSSProperties, type ReactNode } from "react";
import type { ServicesContent } from "@content/pages/services";
import { Swl } from "@/features/site/pages/service/art";
import { SwipeIcon } from "@/features/site/pages/services/art";
import { Cue } from "@/features/site/cue";
import { Shot } from "./shot";

/** كلمة في نص مكانها على الصورة، بنفس ميل المكان. */
function Word({
  at,
  size,
  fill,
  font,
  look,
  children,
}: {
  at: string;
  size: number;
  fill: string;
  font: string;
  look?: string;
  children: ReactNode;
}) {
  return (
    <text
      transform={at}
      className={look}
      fontSize={size}
      textAnchor="middle"
      fill={fill}
      style={{ fontFamily: font }}
    >
      {children}
    </text>
  );
}

/** لوجو سويد الرسمي على الصورة، ونصه عند نقطة البداية. */
const Official = ({
  at,
  width,
  look,
}: {
  at: string;
  width: number;
  look: string;
}) => (
  <g transform={at}>
    <Swl
      className={`swl ${look}`}
      x={`${-width / 2}`}
      y={`${-width * 0.134}`}
      width={`${width}`}
      height={`${width * 0.268}`}
    />
  </g>
);

const SIGN = "matrix(.978 .208 0 1 540 205)";
const SCREEN = "matrix(.918 -.12 .14 .93 267 248)";
const BOX = "matrix(.84 .54 -.06 .98 513 424)";
const COVER = "matrix(1 -.02 .17 .98 500 430)";

/** نفس الأماكن الأربعة في الحالتين، والفرق في اللي مركب عليها. */
function Places({
  id,
  cover,
  sign,
  screen,
  box,
  note,
}: {
  id: string;
  cover: "sweed-notebook" | "sweed-notebook-blank";
  sign: ReactNode;
  screen: ReactNode;
  box: ReactNode;
  note?: ReactNode;
}) {
  return (
    <svg viewBox="0 0 640 440" aria-hidden="true">
      <rect width="640" height="440" fill="#fff" />
      <Shot
        clip={`${id}a`}
        at={[0, 0, 376, 250]}
        photo="service-identity-01"
        view={[176, 0, 724, 482]}
      >
        {sign}
      </Shot>
      <Shot
        clip={`${id}b`}
        at={[384, 0, 256, 216]}
        photo="service-identity-02"
        view={[232, 205, 470, 396]}
      >
        <g transform={SCREEN}>
          <clipPath id={`${id}s`}>
            <rect width="201" height="417" rx="19" />
          </clipPath>
          <g clipPath={`url(#${id}s)`}>{screen}</g>
          <path
            d="M52-1h98c-6 2-4 17-16 17H68C56 16 58 1 52-1z"
            fill="#0b0a10"
          />
        </g>
      </Shot>
      <Shot
        clip={`${id}c`}
        at={[0, 258, 376, 182]}
        photo="service-identity-04"
        view={[290, 300, 480, 232]}
      >
        {box}
      </Shot>
      <Shot
        clip={`${id}d`}
        at={[384, 224, 256, 216]}
        photo={cover}
        view={[90, 90, 720, 607]}
      >
        {note}
      </Shot>
    </svg>
  );
}

export function IdentCard({ c }: { c: ServicesContent["identCard"] }) {
  const id = useId();
  return (
    <div className="wv w4" style={{ "--p": "50" } as CSSProperties}>
      <Cue say="drag" />
      <div className="w4-b">
        {/* من غير هوية: كل مكان باسم مختلف وخط ولون مختلفين. */}
        <Places
          id={`${id}0`}
          cover="sweed-notebook-blank"
          sign={
            <Word
              at={SIGN}
              size={150}
              fill="#9be3b0"
              font="Times New Roman,serif"
              look="lit-g"
            >
              {c.text}
            </Word>
          }
          screen={
            <>
              <rect width="202" height="418" fill="#fff" />
              <rect width="202" height="120" fill="#2b6cb0" />
              <Word
                at="translate(101 82)"
                size={44}
                fill="#fff"
                font="Courier New,monospace"
              >
                {c.text3}
              </Word>
              <rect x="14" y="138" width="174" height="96" fill="#d3e2f2" />
              <rect x="14" y="248" width="174" height="44" fill="#2b6cb0" />
              <rect x="14" y="306" width="174" height="96" fill="#d3e2f2" />
            </>
          }
          box={
            <>
              <g className="ink">
                <polygon
                  points="440,331 589,427 577,524 434,428"
                  fill="#f2a29b"
                />
                <polygon
                  points="589,427 660,383 650,478 577,524"
                  fill="#c8372d"
                />
              </g>
              <Word at={BOX} size={34} fill="#8f1d15" font="cursive" look="ink">
                {c.text2}
              </Word>
            </>
          }
          note={
            <Word at={COVER} size={66} fill="#d99a1c" font="Arial,sans-serif">
              {c.text4}
            </Word>
          }
        />
        <div className="w4-a">
          {/* بهوية واحدة: لوجو سويد الرسمي وألوانه على نفس الأماكن. */}
          <Places
            id={`${id}1`}
            cover="sweed-notebook"
            sign={<Official at={SIGN} width={440} look="lit" />}
            screen={
              <>
                <rect width="202" height="418" fill="#fff" />
                <rect width="202" height="120" fill="#261b3e" />
                <Official at="translate(101 70)" width={128} look="on-dark" />
                <rect
                  x="14"
                  y="138"
                  width="174"
                  height="96"
                  rx="14"
                  fill="#fde3ec"
                />
                <rect
                  x="14"
                  y="248"
                  width="174"
                  height="44"
                  rx="14"
                  fill="#ed2062"
                />
                <rect
                  x="14"
                  y="306"
                  width="174"
                  height="96"
                  rx="14"
                  fill="#fde3ec"
                />
              </>
            }
            box={
              <>
                <polygon
                  className="ink"
                  points="589,427 660,383 650,478 577,524"
                  fill="#ed2062"
                />
                <Official at={BOX} width={112} look="ink" />
              </>
            }
          />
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
