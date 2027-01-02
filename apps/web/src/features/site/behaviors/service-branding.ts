import { $, $$, goTo, type Behavior } from "./core";
import { atTop, choice, showOnly, words } from "./service-parts";

const light = (tower: HTMLElement, part: number, done: boolean) => {
  tower.style.setProperty("--p", String(part));
  tower.classList.toggle("done", done);
};

/** البند متعلم أو لأ، باللون وعلامة الصح ولقارئ الشاشة. */
const pick = (item: HTMLElement, chosen: boolean) => {
  item.classList.toggle("on", chosen);
  item.setAttribute("aria-pressed", String(chosen));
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

/** كل ضغطة بتعلم على بند أو بتشيله، والمبنى بينور على قد اللي اتعلم. */
export const towerRooms: Behavior = ({ on }) => {
  const tower = $(".bc-t .bd")!;
  const rooms = $$(".bc-l li button");
  const title = $(".bc-t p b")!;
  const text = $(".bc-t p span")!;
  const percent = $(".bc-p")!;
  const empty = [title.textContent, text.textContent];
  for (const room of rooms)
    on(room, "click", () => {
      pick(room, room.getAttribute("aria-pressed") !== "true");
      const count = rooms.filter(
        (other) => other.getAttribute("aria-pressed") === "true",
      ).length;
      const part = count / rooms.length;
      light(tower, part, part === 1);
      percent.textContent = `${Math.round(part * 100)}%`;
      title.textContent = count ? $("b", room)!.textContent : empty[0]!;
      text.textContent = count ? $("small", room)!.textContent : empty[1]!;
    });
};

/** اختيار الاحتياج بيقول أنهي باقة، واختيار الدور بيختار اللي جواه. */
export const packageFloors: Behavior = ({ on, calm }) => {
  const box = $(".bp")!;
  const needs = $$(".bp-n button");
  const floors = $$(".bp-b ol button");
  const results = $$(".bp-r article");
  const tower = $(".bd", box)!;
  const now = $(".bp-now button")!;
  const show = (level: number) => {
    box.dataset.l = String(level);
    light(tower, [0.36, 0.68, 1][level]!, level === 2);
    showOnly(results, level);
    const name = $("h3", results[level]!)!.textContent;
    if ($("b", now)!.textContent !== name) $("b", now)!.textContent = name;
    floors.forEach((floor, i) => floor.classList.toggle("on", i <= level));
  };
  const levelOf = (need: HTMLElement) => Number(need.dataset.l);
  for (const need of needs)
    on(need, "click", () => {
      pick(need, !need.classList.contains("on"));
      show(
        Math.max(
          0,
          ...needs.filter((x) => x.classList.contains("on")).map(levelOf),
        ),
      );
    });
  floors.forEach((floor, level) =>
    on(floor, "click", () => {
      for (const need of needs) pick(need, levelOf(need) <= level);
      show(level);
    }),
  );
  on(now, "click", () => goTo($(".bp-r")!, calm));
  show(0);
};
