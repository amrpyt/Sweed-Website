import { unrecorded } from "@/features/analytics/private";
import { Fragment, type ComponentProps } from "react";
import { identity } from "@content/pages/service-identity";
import { Logo, Scene } from "@/features/site/pages/service/scene";

/*
 * الأماكن الخمسة اللي الهوية بتتجرب عليها. الاسم واللون والشكل بيتغيروا من
 * فورم التجربة في أول الصفحة، بالألوان a و b وبالعلامة mk.
 */
const t = identity.sample;

const DOT = <circle cx="50" cy="50" r="46" />;
const STAR = (
  <path d="M50 2c6 32 16 42 48 48-32 6-42 16-48 48-6-32-16-42-48-48 32-6 42-16 48-48z" />
);
/** أشكال العلامة اللي الزائر بيختار منها. الأول هو اللي ظاهر، ونجمة سويد أولهم. */
export const SHAPES = [
  <Fragment key="star">{STAR}</Fragment>,
  <Fragment key="dot">{DOT}</Fragment>,
  <path key="arch" d="M8 96V50a42 42 0 0 1 84 0v46z" />,
];

/** اسم التجربة على المكان. بيتغير مع اللي الزائر بيكتبه. */
function Name(logo: Omit<ComponentProps<typeof Logo>, "children">) {
  return (
    <Logo {...logo} shape={STAR}>
      <text
        data-nm=""
        {...unrecorded}
        y={logo.size * 0.3}
        fontSize={logo.size}
      >
        {t.name}
      </text>
    </Logo>
  );
}

function Sign() {
  return (
    <Scene box={[1024, 701]} photo="service-identity-01">
      {() => (
        <Name
          at="matrix(.978 .208 0 1 556 196)"
          size={112}
          max={470}
          look="neo"
          mark="var(--a)"
          word="var(--b)"
        />
      )}
    </Scene>
  );
}

const PRODUCTS = [
  [12, 100],
  [104, 100],
  [12, 204],
  [104, 204],
] as const;

function Phone() {
  return (
    <Scene box={[777, 777]} photo="service-identity-02">
      {({ clip }) => (
        <g transform="matrix(.918 -.12 .14 .93 267 248)">
          <clipPath id={clip}>
            <rect width="201" height="417" rx="19" />
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <rect width="202" height="418" fill="#fff" />
            <rect width="202" height="86" fill="var(--a)" />
            <Name
              at="matrix(1 0 0 1 101 60)"
              size={30}
              max={160}
              mark="var(--b)"
              word="var(--b)"
            />
            <g fill="var(--b)">
              {PRODUCTS.map(([x, y]) => (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width="84"
                  height="94"
                  rx="12"
                />
              ))}
            </g>
            <g fill="var(--a)" opacity=".9">
              {PRODUCTS.map(([x, y]) => (
                <g key={`${x}-${y}`}>
                  <svg
                    className="mk"
                    viewBox="0 0 100 100"
                    x={x + 22}
                    y={y + 18}
                    width="40"
                    height="40"
                  >
                    {STAR}
                  </svg>
                  <rect x={x + 18} y={y + 72} width="48" height="6" rx="3" />
                </g>
              ))}
            </g>
            <rect
              x="12"
              y="318"
              width="177"
              height="46"
              rx="14"
              fill="var(--a)"
            />
            <text x="100" y="348" textAnchor="middle" fontSize="20" fill="#fff">
              {t.order}
            </text>
          </g>
          <path
            d="M52-1h98c-6 2-4 17-16 17H68C56 16 58 1 52-1z"
            fill="#0b0a10"
          />
        </g>
      )}
    </Scene>
  );
}

function Card() {
  return (
    <Scene box={[852, 1000]} photo="service-identity-03" height={1460}>
      {({ shade, paper }) => (
        <>
          <Name
            at="matrix(.968 -.25 .25 .968 330 340)"
            size={84}
            max={430}
            look="foil"
            mark="var(--b)"
            word="var(--b)"
          />
          <g transform="matrix(.985 .174 -.174 .985 210 560)">
            <rect
              x="8"
              y="14"
              width="430"
              height="238"
              rx="6"
              fill="#000"
              opacity=".38"
              filter={`url(#${shade})`}
            />
            <rect width="430" height="238" rx="5" fill="#fbfaf7" />
            <rect width="430" height="238" rx="5" fill={`url(#${paper})`} />
            <rect x="418" width="12" height="238" fill="var(--a)" />
            <Name
              at="matrix(1 0 0 1 290 64)"
              size={40}
              max={210}
              mark="var(--a)"
              word="var(--a)"
            />
            <text className="cn" x="396" y="152" fontSize="30" fill="#261b3e">
              {t.person}
            </text>
            <text className="cn" x="396" y="190" fontSize="22" fill="#6d6e70">
              {t.role}
            </text>
            <rect x="316" y="208" width="80" height="4" fill="var(--a)" />
          </g>
        </>
      )}
    </Scene>
  );
}

function Box() {
  return (
    <Scene box={[836, 774]} photo="service-identity-04">
      {() => (
        <>
          <g style={{ mixBlendMode: "multiply" }}>
            <polygon points="440,331 589,427 577,524 434,428" fill="var(--b)" />
            <polygon points="589,427 660,383 650,478 577,524" fill="var(--a)" />
          </g>
          <Name
            at="matrix(.84 .54 -.06 .98 513 424)"
            size={40}
            max={104}
            look="mul"
            mark="var(--a)"
            word="var(--a)"
          />
        </>
      )}
    </Scene>
  );
}

function Office() {
  return (
    <Scene box={[728, 760]} photo="service-identity-05">
      {() => (
        <Name
          at="matrix(.985 .06 0 1 440 300)"
          size={92}
          max={430}
          look="neo"
          mark="var(--b)"
          word="#fff"
        />
      )}
    </Scene>
  );
}

export const TRY_SCENES = [Sign, Phone, Card, Box];
export const MEET_SCENES = [Sign, Card, Phone, Box, Office];
