import { $, $$, type Behavior } from "./core";
import {
  inView,
  onceSeen,
  press,
  replay,
  showOnly,
  words,
} from "./service-parts";

/** على الموبايل والتابلت: لو الرسمة مش باينة كلها، الصفحة بتتحرك لحد ما تبان هي وزرايرها. */
function showWhole(node: HTMLElement, calm: boolean) {
  if (innerWidth >= 1200) return;
  const head = $("header")?.offsetHeight ?? 0;
  const { top, bottom, height } = node.getBoundingClientRect();
  if (top >= head && bottom <= innerHeight) return;
  const space = Math.max(0, (innerHeight - head - height) / 2);
  scrollBy({ top: top - head - space, behavior: calm ? "auto" : "smooth" });
}

/** موبايل صاحب الشركة قبل النظام وبعده. */
export const ownerPhone: Behavior = ({ on, calm, every }) => {
  const phone = $(".bz-h")!;
  const buttons = $$(".bz-sw button");
  let auto = true;
  const show = (mode: string) => {
    phone.dataset.m = mode;
    for (const button of buttons)
      button.classList.toggle("on", button.dataset.m === mode);
  };
  for (const button of buttons)
    on(button, "click", () => {
      auto = false;
      show(button.dataset.m!);
      showWhole(phone, calm);
    });
  if (!calm)
    every(5200, () => {
      if (auto && !document.hidden && scrollY < innerHeight)
        show(phone.dataset.m === "0" ? "1" : "0");
    });
};

/** الخيوط اللي كلها في إيد صاحب الشركة. */
export const threads: Behavior = ({ on }) => {
  const board = $(".bz-o")!;
  const tasks = $$("button", board);
  const lines = $$("path", board);
  const note = $(".mk-a")!;
  const [none, few, some, all] = words(note);
  tasks.forEach((task, i) =>
    on(task, "click", () => {
      const held = task.classList.toggle("on");
      task.setAttribute("aria-pressed", String(held));
      lines[i]?.classList.toggle("on", held);
      const count = tasks.filter((x) => x.classList.contains("on")).length;
      $(".me", board)!.style.setProperty("--k", String(count));
      const line = !count ? none : count < 3 ? few : count < 6 ? some : all;
      note.textContent = (line ?? "").replace("{n}", String(count));
    }),
  );
};

/** الأدراج: 12 نظام. على الموبايل التفاصيل بتفتح تحت صف الدرج. */
export const drawers: Behavior = ({ on, calm, every }) => {
  const buttons = $$(".bz-d button");
  const files = $$(".bz-f article");
  const panel = $(".bz-f")!;
  const star = $<SVGSVGElement>(".bz-st")!;
  let current = 0;
  let auto = true;
  const open = (index: number) => {
    current = index;
    press(buttons, index);
    const { offsetLeft, offsetTop } = buttons[index]!;
    star.style.transform = `translate(${offsetLeft}px,${offsetTop}px)`;
    showOnly(files, index);
    if (innerWidth > 1000) return $(".bz-c")!.append(panel);
    const columns = innerWidth <= 720 ? 2 : 3;
    const rowEnd = Math.ceil((index + 1) / columns) * columns;
    buttons[Math.min(rowEnd, buttons.length) - 1]!.after(panel);
  };
  open(0);
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      auto = false;
      open(i);
    }),
  );
  if (!calm && innerWidth > 1000)
    every(3000, () => {
      if (auto && inView($(".bz-d")!, 0.6, 0.4))
        open((current + 1) % buttons.length);
    });
};

/** تقويم السنة: المدة بتنور شهورها وشغلها. */
export const calendar: Behavior = ({ on }) => {
  const times = $$(".bz-yt button");
  const lists = $$(".bz-yl ul");
  const months = $$(".bz-m li");
  const open = (index: number) => {
    press(times, index);
    showOnly(lists, index);
    const active = times[index]!.dataset.m!.split(",");
    months.forEach((month, i) => {
      replay(month, "on");
      month.classList.toggle("on", active.includes(String(i)));
    });
  };
  open(times.findIndex((time) => time.classList.contains("on")));
  times.forEach((time, i) => on(time, "click", () => open(i)));
};

/** الطلب بيعدي على الإدارات واحدة ورا التانية. */
export const handoff: Behavior = ({ on, calm, every }) => {
  const teams = $$(".bz-l li");
  const star = $<SVGSVGElement>(".bz-l>svg")!;
  let current = calm ? teams.length - 1 : 0;
  const show = () => {
    teams.forEach((team, i) => team.classList.toggle("on", i <= current));
    const { offsetLeft, offsetTop, offsetWidth } = teams[current]!;
    star.style.transform = `translate(${offsetLeft + offsetWidth / 2}px,${offsetTop}px)`;
  };
  show();
  on(window, "resize", show);
  if (!calm)
    every(1300, () => {
      if (!inView(teams[0]!.parentElement!)) return;
      current = (current + 1) % teams.length;
      show();
    });
};

/** رسم النمو بيطلع أول ما يظهر. */
export const growth: Behavior = (live) => {
  const card = $(".bz-g .big")!;
  onceSeen(live, card, 0.4, () => card.classList.add("go"));
};
