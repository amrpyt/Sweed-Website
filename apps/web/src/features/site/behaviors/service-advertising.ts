import { $, $$, type Behavior } from "./core";
import { fitLogos } from "./fit-logos";
import {
  atTop,
  inView,
  mark,
  onceSeen,
  showOnly,
  words,
} from "./service-parts";

/** اللوحة اللي في أول الصفحة بتقلب إعلاناتها. */
export const heroBoard: Behavior = ({ calm, every }) => {
  const faces = $$(".bb-h .bb-f>div");
  let current = 0;
  if (!calm)
    every(3400, () => {
      if (atTop()) mark(faces, (current = (current + 1) % faces.length));
    });
};

/** كل ما تبعد، اللوحة الزحمة بتضيع والواضحة بتفضل. */
export const distance: Behavior = ({ on }) => {
  const street = $(".ad-v")!;
  const range = $<HTMLInputElement>("input", street)!;
  const crowded = $(".b1", street)!;
  const note = $(".mk-a")!;
  const [near, middle, far] = words(note);
  const look = () => {
    const away = Number(range.value) / 100;
    street.style.setProperty("--k", String(away));
    crowded.style.filter = `blur(${(away * 2.2).toFixed(1)}px)`;
    note.textContent = (away < 0.3 ? near : away < 0.65 ? middle : far) ?? "";
  };
  on(range, "input", look);
  look();
};

/** الشارع: 11 حاجة، كل واحدة بتنور لوحدها. */
export const street: Behavior = ({ on, calm, every, fontsReady }) => {
  const signs = $$(".ad-s figure");
  const buttons = $$(".ad-l button");
  const notes = $$(".ad-i article");
  let current = 0;
  let auto = true;
  const open = (index: number) => {
    current = (index + buttons.length) % buttons.length;
    mark(signs, current);
    mark(buttons, current);
    showOnly(notes, current);
  };
  const choose = (index: number) => {
    auto = false;
    open(index);
  };
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      choose(i);
      if (innerWidth <= 1000)
        $(".ad-c")!.scrollIntoView({
          block: "start",
          behavior: calm ? "auto" : "smooth",
        });
    }),
  );
  on($(".ab-n")!, "click", () => choose(current + 1));
  on($(".ab-p")!, "click", () => choose(current - 1));
  fitLogos(".fx1");
  fontsReady(() => fitLogos(".fx1"));
  if (!calm)
    every(3800, () => {
      if (auto && inView($(".ad-s")!, 0.7)) open(current + 1);
    });
};

/** قايمة الفحص بتتعلم أول ما تظهر. */
export const handover: Behavior = (live) => {
  const list = $(".ck")!;
  onceSeen(live, list, 0.4, () => list.classList.add("go"));
};
