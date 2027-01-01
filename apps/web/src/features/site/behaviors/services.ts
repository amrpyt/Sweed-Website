import { $, $$, goTo, type Behavior, type Live } from "./core";

const press = (buttons: HTMLElement[], active: number) =>
  buttons.forEach((button, i) => {
    button.classList.toggle("on", i === active);
    button.setAttribute("aria-pressed", String(i === active));
  });

/** البوصلة اللي فوق: كل خدمة بسؤالها، وبتلف لوحدها لحد ما الزائر يختار. */
export const serviceDial: Behavior = ({ on, calm, every }) => {
  const buttons = $$(".vd button");
  const card = $(".vd-c");
  const needle = $(".vd-r .nd");
  const go = $("[data-dial]");
  if (!buttons.length || !card || !needle || !go) return;
  let current = 0;
  let angle = 0;
  let auto = true;
  const turn = (next: number) => {
    angle += (((((next - current) * 45 + 540) % 360) + 360) % 360) - 180;
    current = next;
    needle.style.setProperty("--n", `${angle}deg`);
    press(buttons, next);
    $("b", card)!.textContent = buttons[next]!.dataset.n ?? "";
    $("em", card)!.textContent = buttons[next]!.dataset.h ?? "";
    card.classList.remove("sw");
    void card.offsetWidth;
    card.classList.add("sw");
  };
  buttons.forEach((button, i) => {
    const choose = () => {
      auto = false;
      turn(i);
    };
    on(button, "click", choose);
    on(button, "mouseenter", () => {
      if (matchMedia("(hover:hover)").matches) choose();
    });
  });
  on(go, "click", () => {
    const target = $(`#svc-${buttons[current]!.dataset.k}`);
    if (target) goTo(target, calm);
  });
  if (!calm)
    every(2600, () => {
      if (auto && scrollY < innerHeight * 0.7 && !document.hidden)
        turn((current + 1) % buttons.length);
    });
};

/** الحمامة بتمشي على الخط مع النزول، والشريط اللي فوق بينور الخدمة الحالية. */
export const serviceRoute: Behavior = ({ on, calm, fontsReady }) => {
  const section = $(".vj");
  const bar = $(".vt");
  const header = $("[data-testid=sweed-standard-header]");
  const line = $(".vj-l");
  const dove = $(".vj-d");
  const base = line && $<SVGPathElement>(".a", line);
  const drawn = line && $<SVGPathElement>(".b", line);
  if (!section || !bar || !header || !line || !dove || !base || !drawn) return;

  const stops = $$(".vx", section);
  const links = $$(".vt a");
  const STEPS = 400;
  let length = 0;
  let heights: number[] = [];
  let current = -2;

  const face = (left: boolean) =>
    dove.style.setProperty("--f", left ? "-1" : "1");
  const place = (x: number, y: number) => {
    dove.style.transform = `translate(${x}px,${y}px)`;
  };
  const center = (stop: HTMLElement, box: DOMRect) => {
    const dot = $(".vx-s", stop)!.getBoundingClientRect();
    return {
      x: dot.left + dot.width / 2 - box.left,
      y: dot.top + dot.height / 2 - box.top,
    };
  };

  const stickBar = () =>
    bar.style.setProperty(
      "--vt",
      `${Math.max(0, Math.round(header.getBoundingClientRect().bottom))}px`,
    );

  const mark = (active: number) =>
    links.forEach((link, i) => {
      link.classList.toggle("on", i === active);
      if (i === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

  const move = () => {
    stickBar();
    const box = section.getBoundingClientRect();
    const phone = innerWidth < 861;
    const y = Math.max(
      20,
      Math.min(box.height - 90, innerHeight * 0.5 - box.top),
    );
    const found = heights.findIndex((height) => height >= y);
    const at = (length * (found < 0 ? STEPS : found)) / STEPS;
    const point = base.getPointAtLength(at);
    const before = base.getPointAtLength(Math.max(0, at - 6));
    line.style.setProperty("--y", `${Math.round(point.y)}px`);
    if (!phone) {
      place(point.x, point.y);
      if (Math.abs(point.x - before.x) > 0.6) face(point.x > before.x);
    }

    let active = -1;
    stops.forEach((stop, i) => {
      const { top } = stop.getBoundingClientRect();
      stop.classList.toggle("lit", top + 60 < innerHeight * 0.55);
      if (top < innerHeight * 0.5) active = i;
    });
    if (box.bottom < innerHeight * 0.4) active = -1;
    if (active === current) return;
    current = active;
    if (phone) {
      const index = Math.max(0, active);
      const side = index % 2 ? 78 : -78;
      const dot = center(stops[index]!, box);
      place(dot.x + side, dot.y);
      face(side < 0);
    }
    mark(active);
    const link = links[active];
    const row = link?.parentElement;
    row?.scrollTo({
      left: link!.offsetLeft - (row.clientWidth - link!.offsetWidth) / 2,
      behavior: calm ? "auto" : "smooth",
    });
  };

  const layout = () => {
    const box = section.getBoundingClientRect();
    const points = stops.map((stop) => center(stop, box));
    const [first] = points;
    const last = points.at(-1);
    if (!first || !last) return;
    let path = `M${first.x} 0 L${first.x},${first.y}`;
    points.slice(1).forEach((point, i) => {
      const from = points[i]!;
      const height = point.y - from.y;
      const bend = i % 2 ? -26 : 26;
      path += ` C${from.x + bend} ${from.y + height * 0.32} ${point.x - bend} ${from.y + height * 0.68} ${point.x},${point.y}`;
    });
    path += ` L${last.x} ${box.height - 90}`;
    base.setAttribute("d", path);
    drawn.setAttribute("d", path);
    length = base.getTotalLength();
    heights = Array.from(
      { length: STEPS + 1 },
      (_, i) => base.getPointAtLength((length * i) / STEPS).y,
    );
    move();
  };

  layout();
  on(header, "transitionend", stickBar);
  on(window, "scroll", move, { passive: true });
  on(window, "resize", layout);
  on(window, "load", layout);
  fontsReady(layout);
};

/** كل رسمة بتتحرك أول ما تظهر. من غير JavaScript ظاهرة كاملة. */
export const serviceReveal: Behavior = ({ calm, watch }) => {
  const io = watch(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("in");
        io.unobserve(target);
      }
    },
    { threshold: 0.35 },
  );
  for (const widget of $$(".vx-w")) {
    if (!calm) widget.classList.add("anim");
    io.observe(widget);
  }
};

/** زراير بتبدل حالة رسمة، وبتبدل لوحدها لحد ما الزائر يختار بنفسه. */
const switcher = (
  { on, calm, every }: Live,
  card: HTMLElement | null,
  buttons: HTMLElement[],
  show: (button: HTMLElement, index: number) => void,
) => {
  if (!card || !buttons.length) return;
  let auto = true;
  const set = (index: number) => {
    press(buttons, index);
    show(buttons[index]!, index);
  };
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      auto = false;
      set(i);
    }),
  );
  if (calm) return;
  every(3600, () => {
    const { top, bottom } = card.getBoundingClientRect();
    const seen = top < innerHeight * 0.7 && bottom > innerHeight * 0.3;
    if (!auto || !seen || document.hidden) return;
    const active = buttons.findIndex((b) => b.classList.contains("on"));
    set((active + 1) % buttons.length);
  });
};

export const serviceCards: Behavior = (live) => {
  const consulting = $(".w2");
  switcher(live, consulting, $$(".w2 button"), (_, i) => {
    consulting!.classList.toggle("on", i === 1);
    const note = $(".w2-t", consulting!)!;
    note.textContent = (i ? note.dataset.after : note.dataset.before) ?? "";
  });

  const film = $(".w6");
  switcher(live, film, $$(".w6 .wsw button"), (button) => {
    film!.dataset.f = button.dataset.f;
  });

  const signs = $(".w7");
  switcher(live, signs, $$(".w7 button"), (button) => {
    signs!.style.setProperty("--k1", button.dataset.a ?? "");
    signs!.style.setProperty("--k2", button.dataset.b ?? "");
  });

  const system = $(".w8");
  switcher(live, system, $$(".w8 .wsw button"), (_, i) =>
    $$(".w8-t section", system!).forEach((screen, j) =>
      screen.classList.toggle("on", i === j),
    ),
  );

  const identity = $(".w4");
  const range = $<HTMLInputElement>(".w4 input");
  if (identity && range)
    live.on(range, "input", () =>
      identity.style.setProperty("--p", range.value),
    );
};
