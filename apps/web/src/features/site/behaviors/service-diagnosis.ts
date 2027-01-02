import { $, $$, type Behavior } from "./core";
import { atTop, inView, mark, onceSeen, press, replay } from "./service-parts";

/** النجمة بتمشي على الساعة، وكل 10 دقايق محطة. */
export const sessionClock: Behavior = ({ calm, every }) => {
  const ticks = $$(".tk");
  const star = $(".hs")!;
  const minute = $(".dg-m b")!;
  const stop = $(".dg-m span")!;
  const stops = $$(".dg-c h3").map((title) => title.textContent);
  const label = minute.textContent?.split(" ")[0];
  const show = (time: number) => {
    const angle = (time * 3 * Math.PI) / 180;
    star.style.transform = `translate(${Math.cos(angle) * 545}px,${-Math.sin(angle) * 545}px)`;
    ticks.forEach((tick, i) => tick.classList.toggle("on", i < time));
    mark(ticks, time, "now");
    minute.textContent = `${label} ${Math.max(1, time)}`;
    stop.textContent = stops[Math.min(5, Math.floor(time / 10))]!;
  };
  let time = calm ? 60 : 1;
  show(time);
  if (!calm)
    every(330, () => {
      if (!atTop()) return;
      time = time >= 66 ? 0 : time + 1;
      show(Math.min(60, time));
    });
};

/** المشكلة اللي بتختارها بتقولك غالبا هتبدأ منين. */
export const startFrom: Behavior = ({ on, calm }) => {
  const problems = $$(".dg-q button");
  const result = $(".dg-r")!;
  const pictures = $$("figure", result);
  const link = $(".btn", result)!;
  const text = result.dataset;
  problems.forEach((problem, i) =>
    on(problem, "click", () => {
      const { h: href = "", t: answer = "" } = problem.dataset;
      const here = href === "/contact";
      press(problems, i);
      mark(pictures, i);
      replay(result, "go");
      result.classList.add("go");
      $("b", result)!.textContent = answer;
      $("p", result)!.textContent = (here ? text.here : text.sure) ?? "";
      link.setAttribute("href", href);
      const label = $(".sweed-action-label", link)!;
      label.textContent = (here ? text.book : text.service) ?? "";
      if (here && text.free) {
        const free = document.createElement("small");
        free.className = "free-tag";
        free.textContent = text.free;
        label.append(free);
      }
      if (innerWidth <= 1000)
        result.scrollIntoView({
          block: "nearest",
          behavior: calm ? "auto" : "smooth",
        });
    }),
  );
};

/** محطات الساعة الستة. */
export const sessionStops: Behavior = ({ on, calm, every }) => {
  const stops = $$(".dg-c article");
  let current = 0;
  let auto = true;
  stops.forEach((stop, i) => {
    for (const type of ["click", "focus"])
      on(stop, type, () => {
        auto = false;
        mark(stops, (current = i));
      });
  });
  if (!calm)
    every(3400, () => {
      if (
        auto &&
        innerWidth > 1000 &&
        inView(stops[0]!.parentElement!, 0.6, 0.3)
      )
        mark(stops, (current = (current + 1) % stops.length));
    });
};

/** الورقة اللي بتخرج بيها بتتكتب أول ما تظهر. */
export const sessionSheet: Behavior = (live) => {
  const page = $(".pg")!;
  onceSeen(live, page, 0.3, () => page.classList.add("go"));
};
