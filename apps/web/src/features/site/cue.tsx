import { cues, type CueWords } from "@content/cues";

/*
 * علامة واحدة في الموقع كله بتقول للزائر: المكان ده بيتضغط أو بيتحرك. بتتحط قبل الزراير
 * على طول. الحركة في behaviors/cues.ts والشكل في styles/cues.css.
 */
const DRAGS: CueWords[] = ["drag", "away"];

function Hand() {
  return (
    <svg className="cue-hand" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 13.5V5.2a1.75 1.75 0 0 1 3.5 0V11m0-.4a1.6 1.6 0 0 1 3.2 0v1m0-.2a1.5 1.5 0 0 1 3 0V15c0 3.7-2.3 6-5.6 6h-.9c-2 0-3.4-.8-4.5-2.4L5 14.9a1.6 1.6 0 0 1 2.5-2L9 14.6" />
      <path className="cue-ring" d="M6.2 6.6a4.7 4.7 0 1 1 9.1 0" />
    </svg>
  );
}

export function Cue({
  say,
  start = false,
  at,
  of,
}: {
  say: CueWords;
  /** مع بداية السطر بدل النص. */
  start?: boolean;
  /** لما الترتيب بيختلف بين الموبايل والشاشة العريضة، فالعلامة ليها مكان في كل واحدة. */
  at?: "phone" | "wide";
  /** مكان الزراير لو مش بعد العلامة على طول. */
  of?: string;
}) {
  return (
    <div
      className={start ? "cue cue-start" : "cue"}
      data-cue={DRAGS.includes(say) ? "drag" : "tap"}
      data-at={at}
      data-of={of}
      aria-hidden="true"
    >
      <Hand />
      {cues[say]}
    </div>
  );
}
