import type { ReactNode } from "react";
import type { ImageName } from "@content/images";
import { drawnPhoto, photo as sized } from "@/features/site/photo";

/*
 * صورة حقيقية جوه رسمة: مكانها في الرسمة، والجزء اللي باين من الصورة. اللي
 * بيتركب فوقها بيتكتب بمقاسات الصورة نفسها.
 */
export function Shot({
  at: [x, y, width, height],
  photo,
  view,
  round = 14,
  clip,
  children,
}: {
  at: [number, number, number, number];
  photo: ImageName;
  /** الجزء الباين: من الشمال، من فوق، عرض، طول. */
  view: [number, number, number, number];
  round?: number;
  clip: string;
  children?: ReactNode;
}) {
  const size = sized(photo);
  return (
    <g className="g7">
      <clipPath id={clip}>
        <rect x={x} y={y} width={width} height={height} rx={round} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <svg
          x={x}
          y={y}
          width={width}
          height={height}
          viewBox={view.join(" ")}
          preserveAspectRatio="xMidYMid slice"
          className="rl"
        >
          <image
            href={drawnPhoto(photo)}
            width={size.width}
            height={size.height}
          />
          {children}
        </svg>
      </g>
    </g>
  );
}

export const STAR =
  "M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z";
