import { $, $$, type Behavior } from "./core";
import { inView, mark, onceSeen, showOnly, words } from "./service-parts";

const two = (value: number) => String(value).padStart(2, "0");
const FOCUS = [
  [24, 42],
  [38, 58],
  [18, 34],
] as const;

/** الكاميرا: العداد بيجري، واللقطة بتتبدل، والفوكس بيمشي مع الماوس. */
export const camera: Behavior = ({ on, calm, every }) => {
  const scene = $(".xh-film")!;
  const view = $(".fl-v", scene)!;
  const time = $(".tc", scene)!;
  const focus = $(".fx", scene)!;
  const shot = $(".sc", scene)!;
  const label = shot.textContent?.split(" ")[0];
  const shots = $$(".fl-bg>div");
  const aim = (x: number, y: number) => {
    focus.style.left = `${x}%`;
    focus.style.top = `${y}%`;
  };
  let followed = false;
  let frame = 0;
  on(scene, "pointermove", (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    followed = true;
    const box = view.getBoundingClientRect();
    aim(
      ((event.clientX - box.left) / box.width) * 100,
      ((event.clientY - box.top) / box.height) * 100,
    );
  });
  if (calm) return;
  every(100, () => {
    if (document.hidden || scrollY > innerHeight) return;
    frame++;
    const seconds = Math.floor(frame / 10);
    time.textContent = [
      two(Math.floor(seconds / 60)),
      two(seconds % 60),
      two((frame % 10) * 10),
    ].join(":");
    if (frame % 60) return;
    const index = (frame / 60) % shots.length;
    mark(shots, index);
    shot.textContent = `${label} ${index + 1}`;
    const [x, y] = FOCUS[index] ?? FOCUS[0];
    if (!followed) aim(x, y);
  });
};

/** فيديوهين بيشتغلوا مع بعض: واحد الناس بتسيبه، وواحد بتكمله. */
export const twoVideos: Behavior = (live) => {
  const { calm, on, cleanup } = live;
  const bad = $(".fl-r.bad")!;
  const good = $(".fl-r.good")!;
  const clock = $(".fl-m b")!;
  const note = $(".fl-m p")!;
  const [both, left, end] = words(note);
  const say = (video: HTMLElement, line: number) => mark($$("p", video), line);
  const fill = (video: HTMLElement, percent: number) =>
    video.style.setProperty("--b", String(percent));
  let timer: ReturnType<typeof setInterval> | undefined;
  cleanup(() => clearInterval(timer));

  const finish = () => {
    bad.classList.add("end");
    good.classList.add("end");
    fill(bad, 26);
    fill(good, 100);
    clock.textContent = "0:15";
    say(good, 2);
    note.textContent = end ?? "";
  };
  const play = () => {
    clearInterval(timer);
    if (calm) return finish();
    for (const video of [bad, good]) {
      video.classList.remove("end");
      fill(video, 0);
      say(video, 0);
    }
    note.textContent = both ?? "";
    let time = 0;
    timer = setInterval(() => {
      time += 0.25;
      clock.textContent = `0:${two(Math.floor(time))}`;
      fill(good, (time / 15) * 100);
      if (time <= 4) fill(bad, (time / 15) * 100);
      if (time === 2) say(bad, 1);
      if (time === 4) {
        bad.classList.add("end");
        note.textContent = left ?? "";
      }
      if (time === 5) say(good, 1);
      if (time === 10) say(good, 2);
      if (time < 15) return;
      clearInterval(timer);
      finish();
    }, 130);
  };
  on($(".fl-m button")!, "click", play);
  onceSeen(live, $(".fl-p")!, 0.5, play);
};

/** شريط المونتاج: كل حتة خدمة، والمؤشر بيقف عليها. */
export const timeline: Behavior = ({ on, calm, every }) => {
  const clips = $$(".tr button");
  const details = $$(".fl-mo article");
  const line = $(".fl-t")!;
  let current = 0;
  let auto = true;
  const open = (index: number) => {
    current = index;
    mark(clips, index);
    showOnly(details, index);
    const { style } = clips[index]!;
    const at = (name: string) => parseFloat(style.getPropertyValue(name));
    line.style.setProperty("--h", String((at("--x") + at("--w") / 2) / 100));
  };
  open(0);
  clips.forEach((clip, i) =>
    on(clip, "click", () => {
      auto = false;
      open(i);
    }),
  );
  if (!calm)
    every(3200, () => {
      if (auto && inView(line)) open((current + 1) % clips.length);
    });
};

/** اللقطة قبل وبعد التلوين. */
export const grading: Behavior = ({ on }) => {
  const frame = $(".fl-b")!;
  const range = $<HTMLInputElement>("input", frame)!;
  const levels = $(".lv")!;
  const look = () => {
    frame.style.setProperty("--p", `${range.value}%`);
    levels.style.setProperty(
      "--q",
      String((1 - Number(range.value) / 100) * 0.75 + 0.25),
    );
  };
  range.style.direction = "ltr";
  on(range, "input", look);
  look();
};
