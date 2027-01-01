/*
 * أساس الحركة: كل سلوك دالة بتاخد live وبتسجل بيه أي حدث أو مؤقت أو متابعة،
 * ولما الصفحة تتقفل كله بيقف مرة واحدة.
 */
export const EASE = "cubic-bezier(.22,1,.36,1)";

export const $ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
) => root.querySelector<T>(selector);
export const $$ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
) => [...root.querySelectorAll<T>(selector)];

type Target = Window | Document | Element;

export type Live = {
  /** الزائر طالب تقليل الحركة من إعدادات جهازه. */
  calm: boolean;
  on: (
    target: Target,
    type: string,
    run: (event: never) => void,
    options?: AddEventListenerOptions,
  ) => void;
  watch: (
    run: (
      entries: IntersectionObserverEntry[],
      io: IntersectionObserver,
    ) => void,
    options?: IntersectionObserverInit,
  ) => IntersectionObserver;
  every: (ms: number, run: () => void) => void;
  after: (ms: number, run: () => void) => void;
  /** بيشتغل كل فريم لحد ما الصفحة تتقفل. */
  frame: (run: (time: number) => void) => void;
  /** بعد ما الخط الرسمي يتحمل، لو الصفحة لسه مفتوحة. */
  fontsReady: (run: () => void) => void;
  cleanup: (run: () => void) => void;
};

export type Behavior = (live: Live) => void;

export function start(behaviors: Behavior[]) {
  const control = new AbortController();
  const { signal } = control;
  const ends: (() => void)[] = [];
  const cleanup = (run: () => void) => ends.push(run);

  const live: Live = {
    calm: matchMedia("(prefers-reduced-motion: reduce)").matches,
    on: (target, type, run, options) =>
      target.addEventListener(type, run as EventListener, {
        ...options,
        signal,
      }),
    watch: (run, options) => {
      const io = new IntersectionObserver(run, options);
      cleanup(() => io.disconnect());
      return io;
    },
    every: (ms, run) => {
      const id = setInterval(run, ms);
      cleanup(() => clearInterval(id));
    },
    after: (ms, run) => {
      const id = setTimeout(run, ms);
      cleanup(() => clearTimeout(id));
    },
    frame: (run) => {
      let id = 0;
      const tick = (time: number) => {
        run(time);
        id = requestAnimationFrame(tick);
      };
      id = requestAnimationFrame(tick);
      cleanup(() => cancelAnimationFrame(id));
    },
    fontsReady: (run) =>
      void document.fonts.ready.then(() => !signal.aborted && run()),
    cleanup,
  };

  for (const run of behaviors) run(live);

  return () => {
    control.abort();
    for (const end of ends.reverse()) end();
  };
}

/** ظهور هادي: من تحت لفوق شوية مع وضوح تدريجي. */
export const fadeIn = (element: Element, delay: number, y = 20) =>
  element.animate(
    [
      { opacity: 0, transform: `translateY(${y}px)` },
      { opacity: 1, transform: "none" },
    ],
    { duration: 700, delay, easing: EASE, fill: "backwards" },
  );

/** نزول لعنصر في نفس الصفحة، تحت الهيدر على طول. */
export function goTo(element: Element, calm: boolean) {
  const header =
    $("[data-jump-bar]") ?? $("[data-testid=sweed-standard-header]");
  const top =
    element.getBoundingClientRect().top + scrollY - (header?.offsetHeight ?? 0);
  scrollTo({ top: Math.max(0, top), behavior: calm ? "auto" : "smooth" });
}
