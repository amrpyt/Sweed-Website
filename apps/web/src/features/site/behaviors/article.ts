import { $, $$, type Behavior } from "./core";
import { press, words } from "./service-parts";
import { toast } from "./toast";

/** المختصر والكامل، وفتح التفاصيل، والبوصلة اللي بتعد القراية. */
export const reading: Behavior = ({ on }) => {
  const page = $(".rd")!;
  const text = $(".ra", page)!;
  const sections = $$("[data-r]", page);
  const links = $$(".rs1 li a");
  const needle = $(".rcr .nd")!;
  const percent = $("#rdP")!;
  const ways = $$(".rg2 button");

  const open = (section: HTMLElement, opened: boolean) => {
    section.classList.toggle("open", opened);
    const button = $(".rm", section);
    if (!button) return;
    button.setAttribute("aria-expanded", String(opened));
    $("span", button)!.textContent = words(button)[opened ? 1 : 0]!;
  };
  const follow = () => {
    const box = text.getBoundingClientRect();
    const part = Math.max(
      0,
      Math.min(
        1,
        (innerHeight * 0.35 - box.top) /
          Math.max(1, box.height - innerHeight * 0.5),
      ),
    );
    page.classList.toggle("go", part > 0 && part < 1);
    page.style.setProperty("--rp", (part * 100).toFixed(1));
    percent.textContent = String(Math.round(part * 100));
    needle.style.setProperty("--n", `${-150 + 150 * part}deg`);
    const current = sections.findLastIndex(
      (section) => section.getBoundingClientRect().top < innerHeight * 0.45,
    );
    links.forEach((link, i) => {
      link.classList.toggle("ok", i < current);
      link.classList.toggle("now", i === current);
    });
  };

  for (const section of sections) {
    const button = $(".rm", section);
    if (button)
      on(button, "click", () =>
        open(section, !section.classList.contains("open")),
      );
  }
  press(
    ways,
    ways.findIndex((way) => way.classList.contains("on")),
  );
  ways.forEach((way, i) =>
    on(way, "click", () => {
      press(ways, i);
      page.classList.toggle("short", way.dataset.m === "short");
      for (const section of sections) open(section, false);
      follow();
    }),
  );
  on(window, "scroll", follow, { passive: true });
  on(window, "resize", follow);
  follow();
};

export const copyLink: Behavior = ({ on }) => {
  const button = $("#rdCopy")!;
  const { u: url = "", done = "" } = button.dataset;
  /* لو المتصفح مانع النسخ، اللينك نفسه بيظهر ويتنسخ بالإيد. */
  on(button, "click", async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast(done);
    } catch {
      toast(url);
    }
  });
};
