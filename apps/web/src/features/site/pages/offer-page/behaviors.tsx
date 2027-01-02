"use client";

import { $, $$, type Behavior } from "@/features/site/behaviors/core";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

/** كل عنوان في سطر واحد: بيصغر لحد ما يدخل في العرض. */
const fit: Behavior = ({ on, fontsReady }) => {
  const run = () => {
    for (const title of $$("[data-fit]")) {
      title.style.fontSize = "";
      const box = title.parentElement!.clientWidth;
      if (!box) continue;
      const parts = title.tagName === "H1" ? $$(":scope > *", title) : [title];
      const wide = Math.max(...parts.map((part) => part.scrollWidth));
      if (wide <= box) continue;
      const max = parseFloat(getComputedStyle(title).fontSize);
      const size = Math.floor(((max * box) / wide) * 10 - 2) / 10;
      title.style.fontSize = `${Math.max(17, size)}px`;
    }
  };
  run();
  fontsReady(run);
  on(window, "resize", run);
};

/** الشريط اللي تحت بيظهر بعد ما زرار أول الشاشة يعدي، وبيختفي عند الفورم. */
const stickyBar: Behavior = ({ watch }) => {
  const bar = $("#bar");
  const go = $(".hero .go");
  const form = $("#ask");
  if (!bar || !go || !form) return;
  const seen = new Map<Element, IntersectionObserverEntry>();
  const io = watch(
    (entries) => {
      for (const entry of entries) seen.set(entry.target, entry);
      const first = seen.get(go);
      const passed =
        first && !first.isIntersecting && first.boundingClientRect.top < 0;
      bar.classList.toggle(
        "on",
        Boolean(passed) && !seen.get(form)?.isIntersecting,
      );
    },
    { rootMargin: "0px 0px -60px" },
  );
  io.observe(go);
  io.observe(form);
};

/** الزرار الأساسي بينزل للفورم ويقف على خانة الاسم. */
const askNow: Behavior = ({ on, after, calm }) => {
  on(document, "click", (event: MouseEvent) => {
    if (!(event.target as Element).closest('a[href="#ask"]')) return;
    event.preventDefault();
    $("#ask")?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    after(500, () => $('#ask input[name="n"]')?.focus({ preventScroll: true }));
  });
};

/** رقم العينة اللي قدام الزائر وهو بيسحب على الموبايل. */
const rail: Behavior = ({ on }) => {
  const row = $(".sam");
  const count = $("#sample-now");
  if (!row || !count) return;
  on(
    row,
    "scroll",
    () => {
      const step = (row.children[0] as HTMLElement).offsetWidth + 12;
      const at = Math.round(Math.abs(row.scrollLeft) / step) + 1;
      count.textContent = String(Math.min(row.children.length, at));
    },
    { passive: true },
  );
};

/** تكبير أي صورة من صور العينات. */
const zoom: Behavior = ({ on }) => {
  const box = $<HTMLDialogElement>("#zoom");
  const big = box && $<HTMLImageElement>("img", box);
  if (!box || !big) return;
  on(document, "click", (event: MouseEvent) => {
    const target = event.target as Element;
    const button = target.closest<HTMLElement>("[data-zoom]");
    if (button) {
      big.src = button.dataset.zoom!;
      big.alt = $<HTMLImageElement>("img", button)?.alt ?? "";
      box.showModal();
    } else if (box.contains(target) && target !== big) box.close();
  });
};

/** العداد من ميعاد حقيقي بس. لما يخلص الصفحة بتتقفل لحظتها من غير ما تستنى السيرفر. */
const countdown: Behavior = ({ every }) => {
  const timer = $("[data-end]");
  if (!timer) return;
  const numbers = $$("b", timer);
  const end = Number(timer.dataset.end);
  const tick = () => {
    let left = Math.floor((end - Date.now()) / 1000);
    if (left < 0) return void (document.documentElement.dataset.over = "");
    [86_400, 3_600, 60, 1].forEach((unit, i) => {
      numbers[i]!.textContent = String(Math.floor(left / unit));
      left %= unit;
    });
  };
  tick();
  every(1000, tick);
};

const RUN = [fit, stickyBar, askNow, rail, zoom, countdown];

export function OfferBehaviors() {
  useBehaviors(RUN);
  return null;
}
