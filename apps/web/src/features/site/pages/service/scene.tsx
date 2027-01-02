import { useId, type CSSProperties, type ReactNode } from "react";
import type { ImageName } from "@content/images";
import { drawnPhoto } from "@/features/site/photo";

type Ids = { shade: string; paper: string; clip: string };

/** اسم وعلامة على صورة، بيتظبط في نص مكانه. */
export function Logo({
  at,
  size,
  max,
  look = "",
  mark,
  word,
  shape = <circle cx="50" cy="50" r="46" />,
  children,
}: {
  at: string;
  size: number;
  max: number;
  look?: string;
  mark: string;
  word: string;
  /** العلامة جنب الاسم. */
  shape?: ReactNode;
  children: ReactNode;
}) {
  return (
    <g transform={at}>
      <g
        className={`lgs ${look}`}
        data-mx={max}
        data-fs={size}
        style={{ "--c1": mark, "--c2": word } as CSSProperties}
      >
        <svg
          className="mk"
          viewBox="0 0 100 100"
          width={size}
          height={size}
          y={-size * 0.52}
        >
          {shape}
        </svg>
        {children}
      </g>
    </g>
  );
}

export function Scene({
  box,
  photo,
  height,
  children,
}: {
  box: [number, number];
  photo: ImageName;
  height?: number;
  children: (ids: Ids) => ReactNode;
}) {
  const id = useId();
  const ids = { shade: `${id}s`, paper: `${id}p`, clip: `${id}c` };
  return (
    <svg
      className="sc"
      viewBox={`0 0 ${box[0]} ${box[1]}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id={ids.shade} x="-20%" y="-20%" width="140%" height="150%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <linearGradient id={ids.paper} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#c9c3bb" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <image
        href={drawnPhoto(photo)}
        width={box[0]}
        height={height ?? box[1]}
      />
      {children(ids)}
    </svg>
  );
}
