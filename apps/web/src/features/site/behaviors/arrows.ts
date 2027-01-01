import { $, $$, type Behavior } from "./core";

/** صف كروت بيتقلب بسهمين، والسهم بيقف عند أول وآخر الصف. */
export const arrows =
  (
    box: string,
    [previous, next]: [string, string],
    { card, gap }: { card: string; gap: number },
  ): Behavior =>
  ({ on, calm, watch }) => {
    const row = $(box);
    const back = $<HTMLButtonElement>(previous);
    const forward = $<HTMLButtonElement>(next);
    if (!row || !back || !forward) return;
    const edges = () => {
      const end = row.scrollWidth - row.clientWidth;
      const at = Math.abs(row.scrollLeft);
      back.disabled = at < 8;
      forward.disabled = at > end - 8;
    };
    const move = (direction: 1 | -1) => {
      const shown = $$(card, row).find((item) => item.offsetWidth);
      row.scrollBy({
        left: direction * (shown ? shown.offsetWidth + gap : 300),
        behavior: calm ? "auto" : "smooth",
      });
    };
    on(back, "click", () => move(1));
    on(forward, "click", () => move(-1));
    on(row, "scroll", edges, { passive: true });
    on(window, "resize", edges);
    watch(edges).observe(row);
    edges();
  };
