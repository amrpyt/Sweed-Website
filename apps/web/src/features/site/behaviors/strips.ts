import { $$, type Behavior, type Live } from "./core";

/*
 * كل الشرايط في الموقع بنفس الطريقة، T14-8 بند 14: الشريط بيتحرك لوحده بهدوء، وبيقف مع
 * الماوس أو اللمس أو التركيز بالكيبورد، وبيتسحب بالماوس والإيد، وأسهم الكيبورد بتحركه.
 * اللي طالب تقليل الحركة بيلاقي الشريط ثابت وبيسحبه بنفسه.
 */
const LOOPS =
  "[class*=projectsViewport], [class*=articlesViewport], [class*=-section__marquee], .mq, .vg-m, .vr-m";
const ROWS =
  ".h2k, .home-offers-section__offersGrid, .team-swiper, .filters > .container, .reelbar, .tb-in, .vt > div, .vs-g, .cs:has([data-t])";

/** بكسل في الثانية. */
const LOOP_SPEED = 36;
const ROW_SPEED = 22;
/** الشريط بيستنى قد إيه بعد ما الزائر يسيبه. */
const REST = 3000;

const rests = new WeakMap<Element, number>();
const restFor = (strip: Element, time = REST) =>
  rests.set(strip, performance.now() + time);

/** الصف بينقل لحد ما الاختيار يبقى في نصه، والحركة الهادية بتستنى. */
export function centerIn(row: HTMLElement, item: HTMLElement, calm: boolean) {
  restFor(row, 2 * REST);
  const box = row.getBoundingClientRect();
  const { left, width } = item.getBoundingClientRect();
  row.scrollBy({
    left: left + width / 2 - (box.left + box.width / 2),
    behavior: calm ? "auto" : "smooth",
  });
}

export const strips: Behavior = (live) => {
  if (live.calm) return;
  for (const strip of $$(LOOPS)) loop(strip, live);
  for (const row of $$(ROWS)) slide(row, live);
};

/** ماسك الشريط بالماوس أو واقف عليه بالكيبورد، والسحب من غير ما الضغطة تتحسب. */
function hold(
  strip: HTMLElement,
  { on, after }: Live,
  {
    drag,
    touch,
    drop,
  }: { drag: (distance: number) => void; touch: boolean; drop?: () => void },
) {
  const state = { held: false, dragging: false };
  let last = 0;
  let travelled = 0;
  let moved = false;
  const mouse = (event: PointerEvent) => event.pointerType === "mouse";
  on(strip, "pointerenter", (event: PointerEvent) => {
    if (mouse(event)) state.held = true;
  });
  on(strip, "pointerleave", () => (state.held = false));
  on(strip, "focusin", (event: FocusEvent) => {
    state.held ||= (event.target as Element).matches(":focus-visible");
  });
  on(strip, "focusout", () => (state.held = false));
  on(strip, "pointerdown", (event: PointerEvent) => {
    restFor(strip);
    if (event.button || !(touch || mouse(event))) return;
    state.dragging = true;
    moved = false;
    travelled = 0;
    last = event.clientX;
  });
  on(window, "pointermove", (event: PointerEvent) => {
    if (!state.dragging) return;
    const distance = event.clientX - last;
    travelled += Math.abs(distance);
    last = event.clientX;
    if (!moved && travelled <= 6) return;
    moved = true;
    drag(distance);
  });
  const release = () => {
    if (!state.dragging) return;
    state.dragging = false;
    restFor(strip);
    if (moved) drop?.();
    after(50, () => (moved = false));
  };
  on(window, "pointerup", release);
  on(window, "pointercancel", release);
  on(strip, "dragstart", (event: DragEvent) => event.preventDefault());
  on(
    strip,
    "click",
    (event: MouseEvent) => {
      if (!moved) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true },
  );
  return state;
}

const resting = (strip: Element) => performance.now() < (rests.get(strip) ?? 0);

/** شريط بيلف من غير أول ولا آخر. */
function loop(strip: HTMLElement, live: Live) {
  const { on, watch, frame, cleanup } = live;
  const track = strip.firstElementChild as HTMLElement | null;
  if (!track?.children.length) return;
  strip.dataset.strip = "loop";
  const back = getComputedStyle(track).animationDirection === "reverse";
  track.style.animation = "none";

  const given = [...track.children];
  const repeated = strip.matches(".vg-m, .vr-m");
  const originals = repeated
    ? given.slice(0, given.length / 2)
    : given.filter((item) => item.getAttribute("aria-hidden") !== "true");
  const count = originals.length;
  const copies: Element[] = [];
  const copy = () => {
    for (const card of originals) {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      for (const control of $$("a,button", clone)) control.tabIndex = -1;
      copies.push(clone);
      track.append(clone);
    }
  };
  if (track.children.length < count * 2) copy();

  const left = (item: Element) => item.getBoundingClientRect().left;
  const between = (a: Element, b: Element) => left(a) - left(b);
  const span = () => between(track.children[0]!, track.children[count]!);
  /* لينكات الشريط اللي بيبدأ من الشمال بتمشي عكس. */
  const side = span() < 0 ? -1 : 1;
  const length = () => Math.abs(span());
  const fill = () => {
    for (let guard = 0; guard < 5; guard++) {
      if (
        track.children.length >= count * 6 ||
        track.scrollWidth >= strip.clientWidth + length() * 1.05
      )
        return;
      copy();
    }
  };

  let x = 0;
  let speed = 0;
  let target: number | null = null;
  let visible = false;
  let before = 0;
  const turn = back && side < 0 ? -1 : 1;
  const state = hold(strip, live, {
    touch: true,
    drag: (distance) => {
      target = null;
      speed = distance * side * 0.6;
      x += distance * side;
    },
  });
  on(strip, "keydown", (event: KeyboardEvent) => {
    const way = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    if (!way || event.defaultPrevented) return;
    event.preventDefault();
    const cards = count === 1 ? originals[0]!.children : track.children;
    const step = cards[1] ? Math.abs(between(cards[0]!, cards[1])) : 300;
    speed = 0;
    target = (target ?? x) + way * side * step;
  });

  watch((entries) => (visible = entries.at(-1)!.isIntersecting)).observe(strip);
  fill();
  on(window, "resize", fill);
  frame((time) => {
    const passed = Math.min(50, time - before) / 1000;
    before = time;
    if (!visible) return;
    if (target !== null) {
      x += (target - x) * 0.12;
      if (Math.abs(target - x) < 0.5) target = null;
    } else if (!state.dragging) {
      if (Math.abs(speed) > 0.3) {
        x += speed;
        speed *= 0.94;
      } else if (!state.held && !resting(strip))
        x += LOOP_SPEED * passed * turn;
    }
    const full = length();
    if (!full) return;
    const turned = ((x % full) + full) % full;
    if (target !== null) target += turned - x;
    x = turned;
    track.style.transform = `translate3d(${x * side}px,0,0)`;
  });

  cleanup(() => {
    for (const clone of copies) clone.remove();
    track.style.transform = track.style.animation = "";
    delete strip.dataset.strip;
  });
}

/** صف ليه أول وآخر: بيروح لآخره ويرجع. */
function slide(row: HTMLElement, live: Live) {
  const { on, watch, frame, cleanup } = live;
  const end = () => row.scrollWidth - row.clientWidth;
  /* على الشاشة الواسعة كل الكروت باينة، فمفيش حاجة تتسحب. */
  const mark = () => {
    if (end() > 4) row.dataset.strip = "row";
    else delete row.dataset.strip;
  };
  mark();
  on(window, "resize", mark);
  let at = 0;
  let way = 1;
  let visible = false;
  let before = 0;
  const state = hold(row, live, {
    touch: false,
    drag: (distance) => row.scrollBy({ left: -distance, behavior: "instant" }),
  });
  on(row, "keydown", (event: KeyboardEvent) => {
    const side = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!side || event.defaultPrevented) return;
    event.preventDefault();
    restFor(row);
    const [first, second] = [
      ...(row.children.length > 1 ? row : row.firstElementChild!).children,
    ].slice(-2);
    const step = second
      ? Math.abs(
          first!.getBoundingClientRect().left -
            second.getBoundingClientRect().left,
        )
      : 200;
    row.scrollBy({ left: side * step, behavior: "smooth" });
  });
  watch((entries) => {
    visible = entries.at(-1)!.isIntersecting;
    mark();
  }).observe(row);
  frame((time) => {
    const passed = Math.min(50, time - before) / 1000;
    before = time;
    if (!visible) return;
    const last = end();
    const now = Math.abs(row.scrollLeft);
    /* الصف اتحرك من برة: الزائر سحبه، أو اختيار نقله لمكانه. */
    if (Math.abs(now - at) > 2) {
      at = now;
      restFor(row, Math.max(REST, (rests.get(row) ?? 0) - performance.now()));
      return;
    }
    if (last <= 4 || state.held || state.dragging || resting(row)) return;
    at += ROW_SPEED * passed * way;
    if (at >= last || at <= 0) {
      at = Math.min(last, Math.max(0, at));
      way = at ? -1 : 1;
      restFor(row, 1400);
    }
    row.scrollLeft = -at;
  });
  cleanup(() => delete row.dataset.strip);
}
