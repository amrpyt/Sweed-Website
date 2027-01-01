import { $, $$, type Behavior } from "./core";
import { atTop, choice, mark, showOnly, words } from "./service-parts";

const light = (tower: HTMLElement, part: number, done: boolean) => {
  tower.style.setProperty("--p", String(part));
  tower.classList.toggle("done", done);
};

/** 8 جهات ولا فريق واحد. */
export const oneTeam: Behavior = (live) => {
  const board = $(".jb")!;
  const line = $(".jb-n")!;
  choice(live, ".xsw", ({ dataset }) => {
    board.dataset.j = dataset.j;
    line.textContent = words(line)[Number(dataset.j)]!;
  });
};

/** المبنى اللي في أول الصفحة بينور دور دور. */
export const heroTower: Behavior = ({ calm, after, every }) => {
  const tower = $(".bd-h")!;
  if (calm) return light(tower, 1, true);
  const parts = [0, 0.4, 0.72, 1, 1, 1];
  let step = 0;
  const next = () => {
    if (!atTop()) return;
    step = (step + 1) % parts.length;
    light(tower, parts[step]!, step > 2);
  };
  after(500, next);
  every(1900, next);
};

/** كل شباك باللي بتستلمه، وبينور مع النزول أو لما تقف عليه. */
export const towerRooms: Behavior = ({ on }) => {
  const tower = $(".bc-t .bd")!;
  const rooms = $$(".bc-l li button");
  const note = $(".bc-t p")!;
  const percent = $(".bc-p")!;
  let holdUntil = 0;
  let current = -1;
  const open = (index: number) => {
    if (index === current) return;
    current = index;
    rooms.forEach((room, i) => room.classList.toggle("lit", i < index));
    mark(rooms, index, "now");
    const part = (index + 1) / rooms.length;
    light(tower, part, index >= rooms.length - 1);
    percent.textContent = `${Math.round(part * 100)}%`;
    const room = rooms[index]!;
    $("b", note)!.textContent = $("b", room)!.textContent;
    $("span", note)!.textContent = $("small", room)!.textContent;
  };
  const follow = () => {
    if (Date.now() < holdUntil) return;
    const line = innerHeight * (innerWidth < 1000 ? 0.66 : 0.62);
    open(
      Math.max(
        0,
        rooms.findLastIndex((room) => room.getBoundingClientRect().top < line),
      ),
    );
  };
  follow();
  on(window, "scroll", follow, { passive: true });
  rooms.forEach((room, i) => {
    const hold = (ms: number) => () => {
      holdUntil = Date.now() + ms;
      open(i);
    };
    on(room, "click", hold(2500));
    on(room, "focus", hold(2500));
    on(room, "mouseenter", hold(1200));
  });
};

/** اختيار الاحتياج بيقول أنهي باقة، واختيار الدور بيختار اللي جواه. */
export const packageFloors: Behavior = ({ on }) => {
  const box = $(".bp")!;
  const needs = $$(".bp-n button");
  const floors = $$(".bp-b ol button");
  const results = $$(".bp-r article");
  const tower = $(".bd", box)!;
  const show = (level: number) => {
    box.dataset.l = String(level);
    light(tower, [0.36, 0.68, 1][level]!, level === 2);
    showOnly(results, level);
    floors.forEach((floor, i) => floor.classList.toggle("on", i <= level));
  };
  const set = (need: HTMLElement, chosen: boolean) => {
    need.classList.toggle("on", chosen);
    need.setAttribute("aria-pressed", String(chosen));
  };
  const levelOf = (need: HTMLElement) => Number(need.dataset.l);
  for (const need of needs)
    on(need, "click", () => {
      set(need, !need.classList.contains("on"));
      show(
        Math.max(
          0,
          ...needs.filter((x) => x.classList.contains("on")).map(levelOf),
        ),
      );
    });
  floors.forEach((floor, level) =>
    on(floor, "click", () => {
      for (const need of needs) set(need, levelOf(need) <= level);
      show(level);
    }),
  );
  show(0);
};
