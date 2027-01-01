import { arrows } from "./arrows";
import { $, $$, type Behavior } from "./core";

export const team = arrows(".team-swiper", ["#teamPrev", "#teamNext"], {
  card: ".swiper-slide",
  gap: 20,
});

/** خط المراحل بيتملي مع النزول، أو لما تقف على مرحلة. */
export const method: Behavior = ({ on }) => {
  const section = $("#methodology");
  const path = $<SVGPathElement>(".method-svg path:last-of-type");
  if (!section || !path) return;
  const steps = $$(".step", section);
  const length = path.getTotalLength();
  path.style.strokeDasharray = String(length);
  const light = (index: number) => {
    path.style.strokeDashoffset = String(
      length * (1 - (index + 1) / steps.length),
    );
    steps.forEach((step, i) => step.classList.toggle("lit", i <= index));
  };
  const follow = () => {
    const { top, bottom, height } = section.getBoundingClientRect();
    if (top >= innerHeight * 0.82 || bottom <= innerHeight * 0.18) return;
    const passed =
      (innerHeight * 0.72 - top) / Math.max(height - innerHeight * 0.22, 1);
    light(Math.round(Math.max(0, Math.min(1, passed)) * (steps.length - 1)));
  };
  light(0);
  steps.forEach((step, i) => {
    for (const type of ["mouseenter", "focus", "click"])
      on(step, type, () => light(i));
  });
  on(window, "scroll", follow, { passive: true });
  follow();
};

const SPIN = [
  { transform: "rotate(-128deg)", easing: "cubic-bezier(.35,0,.25,1)" },
  { transform: "rotate(735deg)", offset: 0.68, easing: "ease-in-out" },
  { transform: "rotate(711deg)", offset: 0.8, easing: "ease-in-out" },
  { transform: "rotate(725deg)", offset: 0.9, easing: "ease-in-out" },
  { transform: "rotate(720deg)" },
];
const ARRIVE = [
  { transform: "scale(1)" },
  { transform: "scale(2.1)" },
  { transform: "scale(1)" },
];

/** البوصلة بتلف مرة واحدة أول ما تظهر، وتقف على النقطة الوردي. */
export const promiseCompass: Behavior = ({ calm, watch }) => {
  const compass = $("[data-compass]");
  const star = compass && $(".cp-star", compass);
  const goal = compass && $(".cp-goal", compass);
  if (calm || !compass || !star || !goal) return;
  star.style.transform = "rotate(-128deg)";
  watch(
    ([entry], io) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      star.animate(SPIN, { duration: 3600 }).onfinish = () =>
        goal.animate(ARRIVE, { duration: 600, easing: "ease-out" });
      star.style.transform = "rotate(0deg)";
    },
    { threshold: 0.7 },
  ).observe(compass);
};
