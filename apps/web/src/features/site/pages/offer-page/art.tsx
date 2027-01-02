import type { ReactNode } from "react";

const line = (path: ReactNode, width = 2.4) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

export const Yes = () => line(<path d="M5 12.5l4.5 4.5L19 7.5" />, 2.8);
export const No = () => line(<path d="M6 6l12 12M18 6L6 18" />);
export const Dash = () => line(<path d="M6 12h12" />);
export const Arrow = () => line(<path d="M17 17L7 7M17 7H7v10" />, 2.75);
export const Zoom = () =>
  line(
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" />
    </>,
    2.2,
  );
export const Whatsapp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.700-6.100c-.3-.1-1.500-.8-1.800-.9-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.800 6.800 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.3.3-1 .9-1 2.300s1 2.700 1.100 2.800c.1.2 2 3 4.800 4.200 1.700.7 2.400.8 3.200.7.5-.1 1.500-.6 1.800-1.200.2-.6.2-1.100.1-1.200z" />
  </svg>
);

/** نجوم أول الشاشة: المكان بالنسبة للشاشة، والمقاس، وتأخير اللمعة. */
export const Stars = ({
  at,
}: {
  at: readonly (readonly [number, number, number, number])[];
}) => (
  <div className="stars" aria-hidden="true">
    {at.map(([x, y, size, delay]) => (
      <svg
        key={x}
        viewBox="-50 -50 100 100"
        width={size}
        style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
      >
        <path
          d="M0-50c6 32 18 44 50 50-32 6-44 18-50 50-6-32-18-44-50-50 32-6 44-18 50-50z"
          fill="currentColor"
        />
      </svg>
    ))}
  </div>
);
