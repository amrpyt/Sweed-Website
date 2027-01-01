import { $$, type Behavior } from "./core";

/** صف الكروت: بيمشي لوحده، ويتسحب بالإيد، وبالأسهم. */
export const carousels: Behavior = (live) => {
  for (const viewport of $$(
    "[class*=projectsViewport],[class*=articlesViewport]",
  ))
    carousel(viewport, live);
};

function carousel(
  viewport: HTMLElement,
  { calm, on, watch, frame, cleanup }: Parameters<Behavior>[0],
) {
  const track = viewport.firstElementChild as HTMLElement;
  const stage = viewport.parentElement!;
  const controls = stage.parentElement!.querySelector<HTMLElement>(".car-row");
  if (calm) {
    if (controls)
      for (const button of $$("button", controls)) button.hidden = true;
    return;
  }

  const originals = [...track.children];
  const count = originals.length;
  const copies: Element[] = [];
  const copy = () => {
    for (const card of originals) {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      for (const control of $$("a,button", clone)) control.tabIndex = -1;
      copies.push(clone);
      track.append(clone);
    }
  };
  const right = (i: number) => track.children[i]!.getBoundingClientRect().right;
  const span = () => right(0) - right(count);
  const step = () => right(0) - right(1);
  copy();
  const fill = () => {
    for (let guard = 0; guard < 5; guard++) {
      if (
        track.children.length >= count * 6 ||
        track.scrollWidth >= viewport.clientWidth + span() * 1.05
      )
        return;
      copy();
    }
  };

  let x = 0;
  let target: number | null = null;
  let hovered = false;
  let restUntil = 0;
  let speed = 0;
  let visible = false;
  let drag: { from: number; start: number; moved: boolean } | null = null;

  const wrap = () => {
    const length = span();
    if (length <= 0) return;
    while (x >= length) {
      x -= length;
      if (target !== null) target -= length;
    }
    while (x < 0) {
      x += length;
      if (target !== null) target += length;
    }
  };

  watch((entries) => (visible = entries[0]!.isIntersecting)).observe(viewport);
  fill();
  on(window, "resize", fill);
  frame(() => {
    if (!visible) return;
    if (target !== null) {
      x += (target - x) * 0.12;
      if (Math.abs(target - x) < 0.5) {
        x = target;
        target = null;
      }
    } else if (!drag) {
      if (Math.abs(speed) > 0.3) {
        x += speed;
        speed *= 0.94;
      } else if (!hovered && performance.now() > restUntil) x += 0.7;
    }
    wrap();
    track.style.transform = `translate3d(${x}px,0,0)`;
  });

  const hoverArea = controls ? viewport : stage;
  on(hoverArea, "mouseenter", () => (hovered = true));
  on(hoverArea, "mouseleave", () => (hovered = false));
  /* التنقل بالكيبورد بيوقف الحركة عشان الكارت ما يهربش. */
  on(viewport, "focusin", () => (hovered = true));
  on(viewport, "focusout", () => (hovered = false));
  on(viewport, "pointerdown", (event: PointerEvent) => {
    drag = { from: event.clientX, start: x, moved: false };
    speed = 0;
    target = null;
  });
  on(window, "pointermove", (event: PointerEvent) => {
    if (!drag) return;
    const distance = event.clientX - drag.from;
    if (Math.abs(distance) > 6) drag.moved = true;
    if (!drag.moved) return;
    const next = drag.start + distance;
    speed = (next - x) * 0.6;
    x = next;
    drag.from = event.clientX;
    wrap();
    drag.start = x;
  });
  const release = () => {
    if (!drag) return;
    viewport.dataset.moved = String(drag.moved);
    drag = null;
    setTimeout(() => (viewport.dataset.moved = "false"), 50);
  };
  on(window, "pointerup", release);
  on(window, "pointercancel", release);
  on(viewport, "dragstart", (event: DragEvent) => event.preventDefault());

  const [previous, next] = $$("button", controls ?? stage).filter(
    (button) => !button.closest("article"),
  );
  const move = (direction: number) => {
    speed = 0;
    restUntil = performance.now() + 2600;
    const size = step();
    const current = (target ?? x) / size;
    target =
      (direction > 0
        ? Math.floor(current + 0.02) + 1
        : Math.ceil(current - 0.02) - 1) * size;
  };
  if (previous) on(previous, "click", () => move(-1));
  if (next) on(next, "click", () => move(1));

  cleanup(() => {
    for (const clone of copies) clone.remove();
    track.style.transform = "";
  });
}
