import { $, $$, type Behavior, type Live } from "./core";

/** بيعلم على واحد بس من القايمة. */
export const mark = (list: Element[], active: number, name = "on") =>
  list.forEach((item, i) => item.classList.toggle(name, i === active));

/** زي mark، ومعاها حالة الزرار لقارئ الشاشة. */
export const press = (buttons: Element[], active: number) => {
  mark(buttons, active);
  buttons.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === active)),
  );
};

export const showOnly = (panels: HTMLElement[], active: number) =>
  panels.forEach((panel, i) => (panel.hidden = i !== active));

/** الجمل اللي بتتبدل في نفس المكان. بتيجي من المحتوى في data-words. */
export const words = (element: HTMLElement) =>
  JSON.parse(element.dataset.words ?? "[]") as string[];

/** بيعيد تشغيل حركة CSS من أولها. */
export const replay = (element: HTMLElement, ...names: string[]) => {
  element.classList.remove(...names);
  void element.offsetWidth;
};

/** أول السكشن فوق top من الشاشة وآخره تحت bottom، والصفحة ظاهرة. */
export const inView = (element: Element, top = 1, bottom = 0) => {
  const box = element.getBoundingClientRect();
  return (
    !document.hidden &&
    box.top < innerHeight * top &&
    box.bottom > innerHeight * bottom
  );
};

/** الزائر لسه في أول شاشة. */
export const atTop = () => !document.hidden && scrollY <= innerHeight;

/** مرة واحدة أول ما العنصر يظهر. */
export const onceSeen = (
  { watch }: Live,
  element: Element,
  threshold: number,
  run: () => void,
) =>
  watch(
    ([entry], io) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      run();
    },
    { threshold },
  ).observe(element);

/** زراير اختيار واحد، زي التبويبات. */
export const choice = (
  { on }: Live,
  selector: string,
  run: (button: HTMLElement) => void,
) => {
  const buttons = $$("button", $(selector)!);
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      press(buttons, i);
      run(button);
    }),
  );
};

/** خطوات الشغل بتنور مع النزول. */
export const workSteps: Behavior = ({ on, calm }) => {
  const list = $(".xw-s");
  const steps = $$(".xw-s li");
  if (!list) return;
  const follow = () => {
    const passed =
      (innerHeight * 0.86 - list.getBoundingClientRect().top) /
      (innerHeight * 0.5);
    steps.forEach((step, i) =>
      step.classList.toggle("on", calm || passed > i / steps.length),
    );
  };
  follow();
  on(window, "scroll", follow, { passive: true });
};

/** صور الأعمال بتفتح واحدة ورا التانية لحد ما الزائر يقف على صورة. */
export const workFan: Behavior = ({ on, every, calm }) => {
  const figures = $$(".xk-fan figure");
  if (!figures.length) return;
  let current = 0;
  let auto = true;
  const open = (index: number) => mark(figures, (current = index));
  open(0);
  figures.forEach((figure, i) => {
    for (const type of ["mouseenter", "focus", "click"])
      on(figure, type, () => {
        auto = false;
        open(i);
      });
  });
  if (!calm)
    every(2600, () => {
      if (auto && inView(figures[0]!.parentElement!))
        open((current + 1) % figures.length);
    });
};
