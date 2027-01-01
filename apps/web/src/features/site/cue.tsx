import { cues, type CueWords } from "@content/cues";
import { ForwardArrow } from "./art";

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

/** تحت أي صف بيتسحب: فيه كام حاجة، وإنت واقف عند أنهي واحدة. */
export function SwipeCue({
  total,
  until,
}: {
  /** عدد الكروت. من غيره الصف زراير صغيرة، فمفيش عداد. */
  total?: number;
  /** أكبر عرض شاشة الصف لسه بيتسحب فيه. */
  until: 735 | 860 | 991 | 1199;
}) {
  return (
    <div className="cue cue-swipe" data-cue="swipe" data-until={until}>
      <Hand />
      <span aria-hidden="true">{cues.swipe}</span>
      {total ? (
        <span className="cue-count" aria-hidden="true">
          <b>1</b> {cues.of} {total}
        </span>
      ) : null}
      <button type="button" aria-label={cues.next}>
        <ForwardArrow width="18" height="18" />
      </button>
    </div>
  );
}

/** على طرف شريط ثابت فوق الصفحة: سهم بيختفي لما توصل لآخره. */
export function SwipeEdge() {
  return (
    <button
      type="button"
      className="cue-edge"
      data-cue="edge"
      data-until="1199"
      tabIndex={-1}
      aria-hidden="true"
    >
      <ForwardArrow width="18" height="18" />
    </button>
  );
}
