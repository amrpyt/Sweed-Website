import { $, $$, type Behavior, type Live } from "./core";
import { centerIn } from "./strips";

const press = (buttons: HTMLElement[], active: number) =>
  buttons.forEach((button, i) => {
    button.classList.toggle("on", i === active);
    button.setAttribute("aria-pressed", String(i === active));
  });

const inView = (live: Live, node: Element, run: (seen: boolean) => void) =>
  live
    .watch(([entry]) => run(Boolean(entry?.isIntersecting)), {
      threshold: 0.25,
    })
    .observe(node);

/** شريط الأقسام: بينزل للقسم، وبينور القسم اللي الزائر واقف عنده. */
export const sectionFilters: Behavior = ({ on, calm }) => {
  const bar = $(".filters");
  if (!bar) return;
  const buttons = $$(".f-btn", bar);
  const target = (button: HTMLElement) =>
    document.getElementById(button.dataset.target ?? "");
  const mark = (active: HTMLElement) => {
    for (const button of buttons) {
      button.classList.toggle("active", button === active);
      button.setAttribute("aria-pressed", String(button === active));
    }
    const row = active.parentElement!;
    centerIn(row, active, calm);
  };
  let quietUntil = 0;
  for (const button of buttons)
    on(button, "click", () => {
      mark(button);
      quietUntil = Date.now() + 1100;
      const section = target(button);
      scrollTo({
        top: section
          ? section.getBoundingClientRect().top + scrollY - bar.offsetHeight
          : 0,
        behavior: calm ? "auto" : "smooth",
      });
    });
  on(
    window,
    "scroll",
    () => {
      if (Date.now() < quietUntil) return;
      const line = innerHeight * 0.4;
      let active = buttons[0]!;
      for (const button of buttons.slice(1)) {
        const section = target(button);
        if (section && section.getBoundingClientRect().top < line)
          active = button;
      }
      if (!active.classList.contains("active")) mark(active);
    },
    { passive: true },
  );
};

/** خطوات التأسيس الأربعة: واحدة مفتوحة، وبتتنقل لوحدها. */
export const foundationSteps: Behavior = ({ on, calm, every }) => {
  const box = $(".fn");
  if (!box) return;
  const cards = $$(".fn-c", box);
  let current = 0;
  let held = false;
  const open = (index: number) => {
    current = index;
    cards.forEach((card, i) => card.classList.toggle("on", i === index));
  };
  cards.forEach((card, i) => {
    for (const type of ["mouseenter", "click", "focus"])
      on(card, type, () => {
        held = true;
        open(i);
      });
  });
  on(box, "mouseleave", () => (held = false));
  if (calm) return;
  every(3600, () => {
    const { top, bottom } = box.getBoundingClientRect();
    if (!held && top < innerHeight && bottom > 0)
      open((current + 1) % cards.length);
  });
};

/** قصص الموبايل: 4 صور لكل عميل، وبتتقلب لوحدها أو بالدوس. */
export const phoneStories: Behavior = (live) => {
  const { on, calm, cleanup } = live;
  const screen = $(".mk-sc");
  if (!screen) return;
  const tabs = $$(".mk-t");
  const stories = $$(".mk-g", screen);
  const details = $$(".mk-d");
  const bars = $$(".mk-bars i", screen);
  let story = 0;
  let slide = 0;
  let seen = false;
  let chosen = false;
  let timer: ReturnType<typeof setTimeout>;

  const show = () => {
    press(tabs, story);
    stories.forEach((item, i) => item.classList.toggle("on", i === story));
    details.forEach((item, i) => item.classList.toggle("on", i === story));
    $$("figure", stories[story]!).forEach((item, i) =>
      item.classList.toggle("on", i === slide),
    );
    bars.forEach((bar, i) => {
      bar.className = "";
      void bar.offsetWidth;
      if (i < slide) bar.className = "done";
      if (i === slide) bar.className = seen && !calm ? "now" : "done";
    });
    clearTimeout(timer);
    if (seen && !calm) timer = setTimeout(next, 4200);
  };
  const next = () => {
    slide++;
    if (slide >= bars.length) {
      slide = 0;
      if (!chosen) story = (story + 1) % stories.length;
    }
    show();
  };
  tabs.forEach((tab, i) =>
    on(tab, "click", () => {
      chosen = true;
      story = i;
      slide = 0;
      show();
    }),
  );
  on($(".mk-tap", screen)!, "click", next);
  inView(live, screen, (visible) => {
    seen = visible;
    show();
  });
  cleanup(() => clearTimeout(timer));
};

/** شاشة الفيديو: الشريط اللي تحتها بيبدل المشهد. */
export const filmStrip: Behavior = (live) => {
  const { on, calm, cleanup } = live;
  const screen = $(".cine");
  const strip = $(".reelbar");
  if (!screen || !strip) return;
  const scenes = $$("figure", screen);
  const buttons = $$("button", strip);
  let current = 0;
  let seen = false;
  let chosen = calm;
  let timer: ReturnType<typeof setTimeout>;
  const go = (index: number) => {
    current = index;
    scenes.forEach((scene, i) => scene.classList.toggle("on", i === index));
    press(buttons, index);
    strip.classList.toggle("auto", !chosen && seen);
    clearTimeout(timer);
    if (!chosen && seen)
      timer = setTimeout(() => go((current + 1) % scenes.length), 5200);
  };
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      chosen = true;
      go(i);
    }),
  );
  const play = $(".play", screen);
  if (play)
    on(play, "click", () => {
      chosen = true;
      go(current);
    });
  inView(live, screen, (visible) => {
    seen = visible;
    go(current);
  });
  cleanup(() => clearTimeout(timer));
};

/** صور الدعاية: عمودين بيمشوا لفوق بسرعتين، وأسهم الكيبورد والسحب بالماوس بيقدموا ويرجعوا. */
export const advertWall: Behavior = (live) => {
  const { on, calm, frame, cleanup } = live;
  const wall = $(".wl-r");
  if (!wall) return;
  if (calm) return;
  const columns = $$(".wl-t", wall).map((track, i) => {
    const originals = [...track.children] as HTMLElement[];
    const copies = originals.map((item) => {
      const copy = item.cloneNode(true) as HTMLElement;
      copy.setAttribute("aria-hidden", "true");
      track.append(copy);
      return copy;
    });
    cleanup(() => {
      for (const copy of copies) copy.remove();
      track.style.transform = "";
    });
    return {
      track,
      count: originals.length,
      y: 0,
      pending: 0,
      speed: i ? 0.95 : 0.6,
      step: () => {
        const [first, second] = track.children as unknown as HTMLElement[];
        return second!.offsetTop - first!.offsetTop;
      },
    };
  });
  let seen = false;
  let held = false;
  inView(live, wall, (visible) => (seen = visible));
  on(wall, "mouseenter", () => (held = true));
  on(wall, "mouseleave", () => (held = false));
  const push = (direction: 1 | -1) => {
    for (const column of columns) column.pending += direction * column.step();
  };
  on(wall, "focusin", () => (held = true));
  on(wall, "focusout", () => (held = false));
  on(wall, "keydown", (event: KeyboardEvent) => {
    const way = ({ ArrowDown: 1, ArrowUp: -1 } as const)[
      event.key as "ArrowDown" | "ArrowUp"
    ];
    if (!way) return;
    event.preventDefault();
    push(way);
  });
  let from: number | null = null;
  on(wall, "pointerdown", (event: PointerEvent) => {
    if (event.pointerType === "mouse") from = event.clientY;
  });
  on(window, "pointermove", (event: PointerEvent) => {
    if (from === null) return;
    for (const column of columns) column.y += from - event.clientY;
    from = event.clientY;
  });
  on(window, "pointerup", () => (from = null));
  on(wall, "dragstart", (event: DragEvent) => event.preventDefault());
  frame(() => {
    if (!seen) return;
    for (const column of columns) {
      const length = column.step() * column.count;
      if (!length) continue;
      const moved = column.pending * 0.1;
      column.pending -= moved;
      const drift = held || Math.abs(column.pending) > 2 ? 0 : column.speed;
      column.y = (((column.y + moved + drift) % length) + length) % length;
      column.track.style.transform = `translate3d(0,${-column.y}px,0)`;
    }
  });
};

/** نماذج المواقع: كل ميزة بشاشتها. */
export const systemSlider: Behavior = ({ on, calm, every }) => {
  const slider = $(".portfolio-system-slider");
  if (!slider) return;
  const slides = $$(".portfolio-system-slide", slider);
  const dots = $$(".portfolio-system-dots i", slider);
  const cards = $$("#web-work .web-solution-card");
  const caption = $(".portfolio-system-caption", slider)!;
  let current = 0;
  let chosen = false;
  const go = (index: number) => {
    current = index;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
      slide.setAttribute("aria-hidden", String(i !== index));
    });
    cards.forEach((card, i) => card.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    $("b", caption)!.textContent = $("b", cards[index]!)!.textContent;
    $("span", caption)!.textContent = $("small", cards[index]!)!.textContent;
  };
  cards.forEach((card, i) =>
    on(card, "click", () => {
      chosen = true;
      go(i);
    }),
  );
  if (!calm)
    every(4200, () => {
      if (!chosen) go((current + 1) % slides.length);
    });
};
