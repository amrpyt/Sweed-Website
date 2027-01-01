import type { Behavior } from "./core";

/**
 * الحركات اللي بتلف على طول بتقف وهي برة الشاشة وبتكمل لما تقرب. الشكل هو هو، والموبايل
 * ما بيرسمش حاجة محدش شايفها.
 */
export const restOffscreen: Behavior = ({ on, watch, calm, cleanup }) => {
  if (calm) return;
  const groups = new Map<Element, Set<HTMLElement | SVGElement>>();
  const io = watch(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        for (const item of groups.get(target) ?? [])
          if (isIntersecting) item.style.removeProperty("animation-play-state");
          else item.style.setProperty("animation-play-state", "paused");
    },
    { rootMargin: "300px" },
  );

  const add = (item: HTMLElement | SVGElement) => {
    const count = getComputedStyle(item).animationIterationCount;
    if (!count.includes("infinite")) return;
    const box = frameOf(item);
    if (!box) return;
    const group = groups.get(box) ?? new Set();
    groups.set(box, group.add(item));
    /* إعادة المتابعة بتدي حالة العنصر دلوقتي، حتى لو الإطار متسجل من قبل. */
    io.unobserve(box);
    io.observe(box);
  };

  for (const animation of document.getAnimations()) {
    const effect = animation.effect as KeyframeEffect | null;
    if (effect?.target && !effect.pseudoElement)
      add(effect.target as HTMLElement | SVGElement);
  }
  on(document, "animationstart", (event: AnimationEvent) => {
    if (!event.pseudoElement) add(event.target as HTMLElement | SVGElement);
  });
  cleanup(() => {
    for (const group of groups.values())
      for (const item of group)
        item.style.removeProperty("animation-play-state");
  });
};

/** الإطار الثابت اللي حوالين الحركة. العنصر نفسه ممكن تكون حركته هي اللي بتدخله الشاشة. */
function frameOf(item: Element) {
  let box = (item.closest("svg") ?? item).parentElement;
  while (box && !(box.offsetWidth && box.offsetHeight)) box = box.parentElement;
  return box;
}
