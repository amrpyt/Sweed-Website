import { $, $$, type Behavior } from "./core";
import { fitLogos } from "./fit-logos";
import {
  choice,
  inView,
  onceSeen,
  press,
  replay,
  showOnly,
} from "./service-parts";

/** الاسم واللون والشكل اللي الزائر بيختارهم بيتطبقوا على الصفحة كلها. */
export const tryIdentity: Behavior = (live) => {
  const { on, calm, every, fontsReady } = live;
  const page = $("main")!;
  const name = $<HTMLInputElement>(".id-t input")!;
  const example = name.defaultValue;
  const fit = () => fitLogos("main .lgs");
  on(name, "input", () => {
    for (const text of $$("[data-nm]"))
      text.textContent = name.value.trim() || name.dataset.empty || example;
    fit();
  });
  fit();
  fontsReady(fit);
  on(window, "load", fit);

  choice(live, ".id-pl", ({ dataset }) => {
    page.style.setProperty("--a", dataset.a ?? "");
    page.style.setProperty("--b", dataset.b ?? "");
  });
  choice(live, ".id-mk", (button) => {
    const shape = $<SVGSVGElement>("svg", button)!.children;
    for (const place of $$<SVGSVGElement>("svg.mk"))
      place.replaceChildren(...[...shape].map((part) => part.cloneNode(true)));
  });

  const places = $$(".id-tb button");
  const scenes = $$(".id-s>div");
  let current = 0;
  let auto = true;
  const open = (index: number) => {
    current = index;
    press(places, index);
    scenes.forEach((scene, i) => scene.classList.toggle("on", i === index));
  };
  places.forEach((place, i) =>
    on(place, "click", () => {
      auto = false;
      open(i);
    }),
  );
  if (!calm)
    every(4200, () => {
      if (
        auto &&
        !document.hidden &&
        scrollY < innerHeight &&
        document.activeElement !== name
      )
        open((current + 1) % scenes.length);
    });
};

/** قبل وبعد: الخط بيتحرك لوحده مرة أول ما يظهر، وبعدها في إيد الزائر. */
export const beforeAfter: Behavior = (live) => {
  const { on, calm, cleanup } = live;
  const box = $(".id-ba")!;
  const range = $<HTMLInputElement>("input", box)!;
  let touched = calm;
  let frame = 0;
  const look = () => box.style.setProperty("--p", `${range.value}%`);
  range.style.direction = "ltr";
  on(range, "input", () => {
    touched = true;
    look();
  });
  look();
  cleanup(() => cancelAnimationFrame(frame));
  onceSeen(live, box, 0.5, () => {
    const start = performance.now();
    const move = (now: number) => {
      if (touched) return;
      const part = Math.min(1, (now - start) / 2600);
      range.value = String(50 + Math.sin(part * Math.PI * 2) * 32);
      look();
      if (part < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
  });
};

/** دليل الهوية بيتقلب صفحة صفحة. */
export const guideBook: Behavior = ({ on, calm, every }) => {
  const tabs = $$(".id-kt button");
  const pages = $$(".id-kb article");
  const book = $(".id-kb")!;
  let current = 0;
  let auto = true;
  const open = (to: number) => {
    const index = (to + tabs.length) % tabs.length;
    const forward =
      index > current || (current === tabs.length - 1 && index === 0);
    current = index;
    press(tabs, index);
    showOnly(pages, index);
    replay(book, "nx", "pv");
    book.classList.add(forward ? "nx" : "pv");
  };
  const choose = (to: number) => {
    auto = false;
    open(to);
  };
  tabs.forEach((tab, i) => on(tab, "click", () => choose(i)));
  on($(".id-n")!, "click", () => choose(current + 1));
  on($(".id-p")!, "click", () => choose(current - 1));
  if (!calm)
    every(3600, () => {
      if (auto && inView(book, 0.6, 0.3)) open(current + 1);
    });
};

/** صح ولا غلط: الإجابة بتظهر بالضغط. */
export const rightOrWrong: Behavior = ({ on }) => {
  for (const card of $$(".id-qg button"))
    on(card, "click", () => card.classList.toggle("on"));
};
