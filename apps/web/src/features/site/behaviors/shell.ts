import { shell } from "@content/shell";
import { $, $$, goTo, type Behavior } from "./core";
import { toast } from "./toast";

const H = "legacy-header__";

/** المنيو على الموبايل، والهيدر اللي بيستخبى مع النزول ويرجع مع الطلوع. */
export const header: Behavior = ({ on, calm }) => {
  const bar = $("[data-testid=sweed-standard-header]");
  const button = $(`.${H}menuButton`);
  const panel = $(`.${H}menuPanel`);
  const backdrop = $(`.${H}menuBackdrop`);
  if (!bar || !button || !panel || !backdrop) return;

  const [bars, close] = $$(`.${H}menuGlyph`, button);
  let open = false;
  const setMenu = (next: boolean) => {
    open = next;
    bar.classList.toggle(`${H}headerMenuOpen`, next);
    backdrop.classList.toggle(`${H}menuBackdropOpen`, next);
    panel.classList.toggle(`${H}menuPanelOpen`, next);
    button.classList.toggle(`${H}menuButtonOpen`, next);
    button.setAttribute("aria-expanded", String(next));
    bars?.classList.toggle(`${H}menuGlyphHidden`, next);
    close?.classList.toggle(`${H}menuGlyphVisible`, next);
    document.body.classList.toggle("sweed-menu-open", next);
  };

  on(button, "click", () => setMenu(!open));
  on(backdrop, "click", () => setMenu(false));
  on(window, "keydown", (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    setMenu(false);
    button.focus();
  });
  on(window, "resize", () => innerWidth > 1080 && open && setMenu(false));

  let last = Math.max(scrollY, 0);
  let direction = 0;
  let travelled = 0;
  on(
    window,
    "scroll",
    () => {
      const y = Math.max(scrollY, 0);
      const moved = y - last;
      last = y;
      if (y <= 120) {
        bar.classList.remove(`${H}headerHidden`);
        travelled = 0;
        return;
      }
      if (!moved || open) return;
      if (Math.sign(moved) !== direction) {
        direction = Math.sign(moved);
        travelled = 0;
      }
      travelled += Math.abs(moved);
      if (travelled < (direction > 0 ? 18 : 10)) return;
      bar.classList.toggle(`${H}headerHidden`, direction > 0);
      travelled = 0;
    },
    { passive: true },
  );

  /* لينك لجزء في نفس الصفحة بينزل بهدوء، وحساب لسه مالوش لينك بيقول كده. */
  on(document, "click", (event: MouseEvent) => {
    const link = (event.target as Element).closest?.("a");
    const href = link?.getAttribute("href");
    if (!link || !href) return;
    if (href === "#social") {
      event.preventDefault();
      toast(shell.social.pending);
      return;
    }
    if (link.closest("[data-moved=true]")) {
      event.preventDefault();
      return;
    }
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    goTo(target, calm);
    if (link.className.includes("skip")) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
};

/** زرار الرجوع لفوق، وخط القراية للمتصفحات اللي مش بترسمه لوحدها. */
export const scrollTools: Behavior = ({ on, calm }) => {
  const top = $<HTMLButtonElement>(".back-to-top__backToTop");
  const bar = $(".progress-indicator__progressBar");
  const needsBar =
    bar && !CSS.supports("animation-timeline: scroll(root block)");
  const update = () => {
    if (top) top.hidden = scrollY <= 400;
    if (needsBar) {
      const length = Math.max(
        1,
        document.documentElement.scrollHeight - innerHeight,
      );
      bar.style.setProperty("--scroll-progress", String(scrollY / length));
    }
  };
  on(window, "scroll", update, { passive: true });
  update();
  if (top)
    on(top, "click", () =>
      scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }),
    );
};

/** العناوين سطر واحد على قد الشاشة. لو هتصغر عن المقروء بتتقسم سطرين متوازنين. */
export const fitTitles: Behavior = ({ on, fontsReady }) => {
  const cards = () => {
    const lines = $$(".home-services-section__titleLine");
    const titles = lines.map((line) => $("strong", line)!);
    if (!titles.length) return;
    for (const title of titles) title.style.cssText = "white-space:nowrap";
    const max = parseFloat(getComputedStyle(titles[0]!).fontSize);
    const size = Math.min(
      max,
      ...lines.map((line, i) => {
        const range = document.createRange();
        range.selectNodeContents(titles[i]!);
        const icon = (line.firstElementChild as HTMLElement).offsetWidth;
        const gap = parseFloat(getComputedStyle(line).columnGap) || 0;
        return (
          (max * (line.clientWidth - icon - gap - 1)) /
          range.getBoundingClientRect().width
        );
      }),
    );
    for (const title of titles)
      title.style.cssText =
        size < 16.5
          ? ""
          : `white-space:nowrap;font-size:${Math.floor(size * 10) / 10}px`;
  };

  const fit = () => {
    cards();
    for (const title of $$("[data-fit]")) {
      title.style.removeProperty("--fz");
      title.classList.remove("two");
      if (!title.offsetParent) continue;
      const range = document.createRange();
      range.selectNodeContents(title);
      const width = () => range.getBoundingClientRect().width;
      const max = parseFloat(getComputedStyle(title).fontSize);
      const room = title.closest(".xh,.xw")
        ? title.parentElement!.clientWidth
        : 1240;
      const available =
        Math.min(room, document.documentElement.clientWidth - 32, 1240) - 2;
      let size = Math.min(max, (max * available) / width());
      if (size < (title.tagName === "H1" ? 30 : 18)) {
        title.classList.add("two");
        size = Math.min(max, (max * available) / width());
      }
      title.style.setProperty("--fz", `${Math.floor(size * 10) / 10}px`);
    }
  };

  let width = innerWidth;
  on(window, "resize", () => {
    if (innerWidth === width) return;
    width = innerWidth;
    fit();
  });
  fontsReady(fit);
  fit();
};

/** الأجزاء اللي بتظهر بهدوء وإنت نازل. من غير JavaScript كلها ظاهرة. */
export const reveal: Behavior = ({ calm, watch }) => {
  if (calm) return;
  const io = watch(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal__visible");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  for (const node of $$(".reveal__reveal")) {
    node.dataset.motionReady = "true";
    io.observe(node);
  }
};
