import type { CSSProperties } from "react";

/* الرسومات والأسهم اللي في الصفحات المعتمدة. uid بيخلي أرقام التدرجات
   ما تتكررش لو الرسمة ظهرت مرتين في نفس الصفحة. */
export type ArtProps = {
  uid?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
  x?: string;
  y?: string;
  width?: string;
  height?: string;
};

export function ActionArrow({ ...rest }: ArtProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.75"
      viewBox="0 0 24 24"
      {...rest}
    >
      <path d="M17 17L7 7" />
      <path d="M17 7H7v10" />
    </svg>
  );
}

export function SkNorth({ uid = "", ...rest }: ArtProps) {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" {...rest}>
      <defs>
        <radialGradient id={`${uid}a`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".3" stopColor="#ffd9e4" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffd9e4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="gl" r="98" fill={`url(#${uid}a)`} />
      <path
        className="ry"
        d="M0-96V96M-96 0H96"
        stroke="#fff"
        strokeWidth="1.5"
        opacity=".7"
      />
      <path
        d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
        fill="#fff"
      />
      <path
        d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
        transform="scale(.5)"
        fill="#ed2062"
      />
    </svg>
  );
}

export function WaveSvg({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 1200 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...rest}
    >
      <path
        d="M-100 150 C 150 50, 350 250, 600 150 C 850 50, 1050 250, 1300 150"
        stroke="rgba(38, 27, 62, 0.08)"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M-100 180 C 150 80, 350 280, 600 180 C 850 80, 1050 280, 1300 180"
        stroke="rgba(38, 27, 62, 0.05)"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M-100 120 C 150 20, 350 220, 600 120 C 850 20, 1050 220, 1300 120"
        stroke="rgba(38, 27, 62, 0.04)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

export function DirectionDial({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 360 360" aria-hidden="true" {...rest}>
      <circle
        className="home-problems-compass-section__dialSurface"
        cx="180"
        cy="180"
        r="158"
      />
      <circle
        className="home-problems-compass-section__dialOuterRing"
        cx="180"
        cy="180"
        r="148"
      />
      <circle
        className="home-problems-compass-section__dialInnerRing"
        cx="180"
        cy="180"
        r="112"
      />
      <circle
        className="home-problems-compass-section__dialCoreRing"
        cx="180"
        cy="180"
        r="72"
      />
      <path
        className="home-problems-compass-section__dialAxis"
        d="M180 32V328M32 180H328"
      />
      <path
        className="home-problems-compass-section__dialDiagonal"
        d="M75 75L285 285M285 75L75 285"
      />
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(278 98)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"01"}
        </text>
      </g>
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(316 180)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"02"}
        </text>
      </g>
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(278 262)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"03"}
        </text>
      </g>
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(82 98)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"04"}
        </text>
      </g>
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(44 180)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"05"}
        </text>
      </g>
      <g
        className="home-problems-compass-section__dialNode "
        transform="translate(82 262)"
      >
        <circle r="18" />
        <text textAnchor="middle" y="4">
          {"06"}
        </text>
      </g>
      <g className="home-problems-compass-section__needle">
        <path
          className="home-problems-compass-section__needleShadow"
          d="M180 183L170 76L180 48L190 76Z"
        />
        <path
          className="home-problems-compass-section__needleBody"
          d="M180 180L173 78L180 58L187 78Z"
        />
        <circle
          className="home-problems-compass-section__needlePivot"
          cx="180"
          cy="180"
          r="12"
        />
      </g>
      <circle
        className="home-problems-compass-section__brandCore"
        cx="180"
        cy="180"
        r="54"
      />
      <text
        className="home-problems-compass-section__brandLetter"
        x="180"
        y="199"
        textAnchor="middle"
      >
        {"S"}
      </text>
    </svg>
  );
}

export function ServicesRoute({ ...rest }: ArtProps) {
  return (
    <svg aria-hidden="true" {...rest}>
      <path />
      <path className="go" pathLength="7" />
    </svg>
  );
}

export function RouteStar({ ...rest }: ArtProps) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" {...rest}>
      <path
        d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SkRose({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...rest}>
      <circle
        cx="100"
        cy="100"
        r="96"
        fill="rgb(255 255 255/.06)"
        stroke="#fff"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#fff"
        strokeOpacity=".22"
        strokeDasharray="1 4"
      />
      <g stroke="#fff" strokeLinecap="round">
        <path
          d="M100 7V19"
          transform="rotate(0 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(6 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(12 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(18 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(24 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(30 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(36 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(42 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(48 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(54 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(60 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(66 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(72 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(78 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(84 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(90 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(96 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(102 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(108 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(114 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(120 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(126 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(132 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(138 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(144 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(150 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(156 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(162 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(168 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(174 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(180 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(186 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(192 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(198 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(204 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(210 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(216 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(222 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(228 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(234 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(240 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(246 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(252 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(258 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(264 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(270 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(276 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(282 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(288 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(294 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(300 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(306 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(312 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(318 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(324 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(330 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(336 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(342 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(348 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(354 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
      </g>
      <g className="nd" style={{ "--n": "0deg" } as CSSProperties}>
        <g transform="rotate(45 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#6f6488" />
          <path d="M100 60L92 92L100 100Z" fill="#4d4169" />
        </g>
        <g transform="rotate(135 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#6f6488" />
          <path d="M100 60L92 92L100 100Z" fill="#4d4169" />
        </g>
        <g transform="rotate(225 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#6f6488" />
          <path d="M100 60L92 92L100 100Z" fill="#4d4169" />
        </g>
        <g transform="rotate(315 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#6f6488" />
          <path d="M100 60L92 92L100 100Z" fill="#4d4169" />
        </g>
        <g transform="rotate(90 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#dbdbdd" />
          <path d="M100 40L89 89L100 100Z" fill="#a3a3a5" />
        </g>
        <g transform="rotate(180 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#dbdbdd" />
          <path d="M100 40L89 89L100 100Z" fill="#a3a3a5" />
        </g>
        <g transform="rotate(270 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#dbdbdd" />
          <path d="M100 40L89 89L100 100Z" fill="#a3a3a5" />
        </g>
        <g transform="rotate(0 100 100)">
          <path d="M100 26L112 88L100 100Z" fill="#ff4f86" />
          <path d="M100 26L88 88L100 100Z" fill="#d3164f" />
        </g>
        <circle
          cx="100"
          cy="100"
          r="7"
          fill="#261b3e"
          stroke="#fff"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function AskStar({ ...rest }: ArtProps) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" {...rest}>
      <path
        fill="currentColor"
        d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50Z"
      />
    </svg>
  );
}

export function CloseIcon({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function SendIcon({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function UpIcon({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export function ChevronIcon({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function SkRose2({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...rest}>
      <circle
        cx="100"
        cy="100"
        r="96"
        fill="#fff"
        stroke="#261b3e"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#261b3e"
        strokeOpacity=".22"
        strokeDasharray="1 4"
      />
      <g stroke="#261b3e" strokeLinecap="round">
        <path
          d="M100 7V19"
          transform="rotate(0 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(6 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(12 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(18 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(24 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(30 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(36 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(42 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(48 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(54 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(60 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(66 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(72 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(78 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(84 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(90 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(96 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(102 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(108 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(114 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(120 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(126 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(132 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(138 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(144 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(150 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(156 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(162 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(168 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(174 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(180 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(186 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(192 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(198 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(204 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(210 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(216 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(222 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(228 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(234 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(240 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(246 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(252 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(258 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(264 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(270 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(276 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(282 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(288 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(294 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(300 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(306 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(312 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(318 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(324 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(330 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(336 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(342 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(348 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(354 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
      </g>
      <g className="nd" style={{ "--n": "0deg" } as CSSProperties}>
        <g transform="rotate(45 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(135 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(225 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(315 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(90 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(180 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(270 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(0 100 100)">
          <path d="M100 26L112 88L100 100Z" fill="#ff4f86" />
          <path d="M100 26L88 88L100 100Z" fill="#d3164f" />
        </g>
        <circle
          cx="100"
          cy="100"
          r="7"
          fill="#fff"
          stroke="#261b3e"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function PlayIcon({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
      <path d="M8 5.2v13.6a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800A.8.8 0 0 0 8 5.200Z" />
    </svg>
  );
}

export function BackArrow({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ForwardArrow({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function SkRose3({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...rest}>
      <circle
        cx="100"
        cy="100"
        r="96"
        fill="#fff"
        stroke="#261b3e"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#261b3e"
        strokeOpacity=".22"
        strokeDasharray="1 4"
      />
      <g stroke="#261b3e" strokeLinecap="round">
        <path
          d="M100 7V19"
          transform="rotate(0 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(6 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(12 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(18 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(24 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(30 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(36 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(42 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(48 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(54 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(60 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(66 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(72 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(78 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(84 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(90 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(96 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(102 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(108 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(114 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(120 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(126 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(132 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(138 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(144 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(150 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(156 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(162 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(168 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(174 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(180 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(186 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(192 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(198 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(204 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(210 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(216 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(222 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(228 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(234 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(240 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(246 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(252 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(258 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(264 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(270 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(276 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(282 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(288 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(294 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(300 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(306 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(312 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(318 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 7V19"
          transform="rotate(324 100 100)"
          strokeWidth="2"
          opacity="0.85"
        />
        <path
          d="M100 9V13"
          transform="rotate(330 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(336 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(342 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(348 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M100 9V13"
          transform="rotate(354 100 100)"
          strokeWidth="1"
          opacity="0.4"
        />
      </g>
      <g className="nd" style={{ "--n": "-150deg" } as CSSProperties}>
        <g transform="rotate(45 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(135 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(225 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(315 100 100)">
          <path d="M100 60L108 92L100 100Z" fill="#b9babf" />
          <path d="M100 60L92 92L100 100Z" fill="#8a8b8e" />
        </g>
        <g transform="rotate(90 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(180 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(270 100 100)">
          <path d="M100 40L111 89L100 100Z" fill="#40354f" />
          <path d="M100 40L89 89L100 100Z" fill="#261b3e" />
        </g>
        <g transform="rotate(0 100 100)">
          <path d="M100 26L112 88L100 100Z" fill="#ff4f86" />
          <path d="M100 26L88 88L100 100Z" fill="#d3164f" />
        </g>
        <circle
          cx="100"
          cy="100"
          r="7"
          fill="#fff"
          stroke="#261b3e"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export function PlaySolid({ ...rest }: ArtProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  );
}

export function CheckIcon({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M5 12.500l4.500 4.500L19 7.500" />
    </svg>
  );
}

export function CloseIcon2({ ...rest }: ArtProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
