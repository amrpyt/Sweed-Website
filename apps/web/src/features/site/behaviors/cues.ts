import { $, $$, EASE, type Behavior } from "./core";

const CONTROLS =
  "button, a, [tabindex], [role=tab], summary, .web-solution-card";
const PICKED =
  '.on, .active, .is-active, [aria-pressed="true"], [aria-selected="true"], [aria-expanded="true"], [open] > summary';
const TIMES = 3;

/** علامات الضغط والسحب: حركة خفيفة أول ما المكان يظهر، وبتقف أول ما الزائر يلمسه. */
export const cues: Behavior = (live) => {
  const { on, watch, calm } = live;
  const io = watch(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        play(target as HTMLElement);
      }
    },
    { rootMargin: "0px 0px -18% 0px" },
  );
  const playing = new Map<Element, Animation[]>();
  const stop = (cue: Element) => {
    io.unobserve(cue);
    for (const animation of playing.get(cue) ?? []) animation.cancel();
    playing.delete(cue);
    cue.removeAttribute("data-moving");
  };
  live.cleanup(() => [...playing.keys()].forEach(stop));

  const play = (cue: HTMLElement) => {
    const target = targetOf(cue);
    if (!target) return;
    const moves =
      cue.dataset.cue === "swipe" ? nudge(target) : pulse(cue, target);
    playing.set(cue, moves);
    cue.setAttribute("data-moving", "");
    void Promise.allSettled(moves.map(({ finished }) => finished)).then(() =>
      cue.removeAttribute("data-moving"),
    );
  };

  live.fontsReady(() => {
    for (const cue of $$(".ah [data-cue]")) cue.setAttribute("data-ready", "");
  });

  for (const cue of $$("[data-cue]")) {
    const target = targetOf(cue);
    if (!target) continue;
    if (cue.dataset.cue === "swipe" || cue.dataset.cue === "edge")
      follow(live, cue, target);
    if (calm || cue.dataset.cue === "edge") continue;
    for (const type of ["pointerdown", "keydown", "focusin", "input"])
      on(target, type, () => stop(cue), { passive: true });
    io.observe(cue);
  }
};

/** الزراير اللي العلامة بتشاور عليها، أو الصف اللي بيتسحب. */
function targetOf(cue: HTMLElement) {
  const { of } = cue.dataset;
  if (of) return $(of, cue.closest("section") ?? document);
  const before = cue.dataset.cue === "swipe" || cue.dataset.cue === "edge";
  return (
    before ? cue.previousElementSibling : cue.nextElementSibling
  ) as HTMLElement | null;
}

/** حلقة وردي حوالين أول اختيار لسه ما اتضغطش. */
function pulse(cue: HTMLElement, target: HTMLElement) {
  if (cue.dataset.cue === "drag") return [];
  const controls = $$(CONTROLS, target);
  const item =
    controls.find((one) => !one.matches(PICKED)) ??
    controls[0] ??
    target.firstElementChild;
  if (!item) return [];
  /* زرار من غير أركان مدورة بتطلع حلقته مربعة، فبتتدور معاه وقت الحركة بس. */
  const round =
    getComputedStyle(item).borderRadius === "0px"
      ? { borderRadius: "14px" }
      : {};
  return [
    item.animate(
      [
        {
          outline: "2px solid rgb(237 32 98 / .9)",
          outlineOffset: "0px",
          ...round,
        },
        {
          outline: "2px solid rgb(237 32 98 / 0)",
          outlineOffset: "9px",
          ...round,
        },
      ],
      { duration: 1300, iterations: TIMES, easing: "ease-out" },
    ),
  ];
}

/** الصف بيتزق ناحية اللي مستخبي ويرجع، مرة واحدة. */
function nudge(row: HTMLElement) {
  if (fits(row)) return [];
  return [...row.children].map((item) =>
    item.animate(
      [{ translate: "0" }, { translate: "54px" }, { translate: "0" }],
      {
        duration: 1400,
        delay: 300,
        easing: EASE,
      },
    ),
  );
}

const fits = (row: HTMLElement) => row.scrollWidth - row.clientWidth <= 4;

/** العداد والسهم بيمشوا مع مكان الصف. السهم في الآخر بيرجع للأول. */
function follow(
  { on, calm, cleanup }: Parameters<Behavior>[0],
  cue: HTMLElement,
  row: HTMLElement,
) {
  const count = $(".cue-count b", cue);
  const update = () => {
    const hidden = row.scrollWidth - row.clientWidth;
    const gone = Math.abs(row.scrollLeft);
    cue.toggleAttribute("data-fits", fits(row));
    cue.toggleAttribute("data-end", gone >= hidden - 4);
    if (!count) return;
    const { children } = row;
    const middle = row.getBoundingClientRect().right - row.clientWidth / 2;
    const at = [...children].findIndex(
      (card) => card.getBoundingClientRect().left <= middle,
    );
    const last = gone >= hidden - 4 && hidden > 4;
    count.textContent = String(
      last ? children.length : gone < 4 ? 1 : Math.max(0, at) + 1,
    );
  };
  on(row, "scroll", update, { passive: true });
  const size = new ResizeObserver(update);
  size.observe(row);
  cleanup(() => size.disconnect());

  on(cue.matches("button") ? cue : $("button", cue)!, "click", () => {
    const behavior = calm ? "auto" : "smooth";
    if (cue.hasAttribute("data-end")) {
      row.scrollTo({ left: 0, behavior });
      return;
    }
    const [first, second] = row.children;
    const card =
      count && first && second
        ? Math.abs(
            first.getBoundingClientRect().left -
              second.getBoundingClientRect().left,
          )
        : row.clientWidth * 0.7;
    row.scrollBy({ left: -card, behavior });
  });
}
