import { $$, type Behavior } from "./core";

/** الأرقام بتعد من الصفر كل مرة تظهر. من غير JavaScript الرقم مكتوب كامل. */
export const counters: Behavior = ({ calm, watch }) => {
  if (calm) return;
  for (const node of $$("[data-count]")) {
    const end = Number(node.dataset.count);
    const sign = node.dataset.plus ?? node.dataset.fmt ?? "";
    const write = (value: number) => {
      node.textContent = `${sign === "+" ? "+" : ""}${value}${sign === "%" ? "%" : ""}`;
    };
    write(end);
    node.style.minWidth = `${node.offsetWidth}px`;
    write(0);
    let run = 0;
    watch(
      ([entry]) => {
        const current = ++run;
        if (!entry?.isIntersecting) return;
        const began = performance.now();
        const tick = (now: number) => {
          if (current !== run || !node.isConnected) return;
          const done = Math.max(0, Math.min(1, (now - began) / 2600));
          write(Math.round(end * (1 - (1 - done) ** 2.4)));
          if (done < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    ).observe(node);
  }
};
