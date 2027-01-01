import { $, $$, fadeIn, goTo, type Behavior } from "./core";
import { goToContact } from "./go-to-contact";
import { player } from "./inline-video";

/** المبنى يبان كامل، يقف، وبعدها الهرم الأبيض يقفل عليه بالراحة مع النزول. */
export const hero: Behavior = ({ calm, on, fontsReady, cleanup }) => {
  const [book, work] = $$(".home-public-page__heroActions button");
  if (book) on(book, "click", () => goToContact("home-hero"));
  if (work) on(work, "click", () => goTo($("#portfolio")!, calm));

  const section = $("#home");
  const pyramid = $("[class*=pyramidOverlay]");
  const building = $("[class*=buildingWrapper]");
  const pin = $(".hero-pin");
  const next = pin?.nextElementSibling as HTMLElement | null;
  if (calm || !section || !pyramid || !building || !pin || !next) return;

  let from = 0;
  let distance = 1;
  const draw = () => {
    const scrolled = Math.min(
      1,
      Math.max(0, (Math.max(scrollY, 0) - from) / distance),
    );
    const p = Math.min(1, Math.max(0, (scrolled - 0.16) / 0.74));
    const peak = 100 - 100 * Math.min(1, p / 0.6);
    const sides = p < 0.45 ? 100 : 100 - (100 * (p - 0.45)) / 0.55;
    pyramid.style.clipPath = `polygon(0% 100%,0% ${sides}%,50% ${peak}%,100% ${sides}%,100% 100%)`;
    building.style.transform = `scale(${1 + 0.025 * p})`;
  };
  const layout = () => {
    const wide = innerWidth > 768;
    const height = section.offsetHeight;
    distance = Math.round(innerHeight * (wide ? 1.25 : 1));
    pin.style.height = `${height + distance}px`;
    section.style.top = `${Math.min(0, innerHeight - height)}px`;
    from = pin.offsetTop + Math.max(0, height - innerHeight);
    next.style.marginTop = `${-Math.round(innerHeight * (wide ? 0.5 : 0.42))}px`;
    const stage =
      $("[class*=buildingSection]")!.offsetHeight + (wide ? 70 : 40);
    pyramid.style.height = `${Math.min(height, stage)}px`;
    draw();
  };
  layout();
  on(window, "resize", layout);
  on(window, "load", layout);
  on(window, "scroll", draw, { passive: true });
  fontsReady(layout);
  cleanup(() => {
    for (const node of [section, pyramid, building, pin, next])
      node.style.cssText = "";
  });
};

/** ظهور العنوان والاتجاهات وكروت المشاكل بالترتيب أول ما السكشن يبان. */
export const problemsIntro: Behavior = ({ calm, watch, cleanup }) => {
  const section = $("#problems");
  if (calm || !section) return;
  const parts = [
    $("[data-problems-heading]", section)!,
    $("[data-problems-visual]", section)!,
    ...$$("[data-problem-card]", section),
  ];
  const show = () =>
    parts.forEach((part) => part.style.removeProperty("opacity"));
  for (const part of parts) part.style.opacity = "0";
  watch(
    (entries, io) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      io.disconnect();
      show();
      parts.forEach((part, i) =>
        fadeIn(part, i < 2 ? i * 250 : 350 + i * 80, 28),
      );
    },
    { threshold: 0.12 },
  ).observe(section);
  cleanup(show);
};

const P = "home-problems-compass-section__";
const ANGLES = [54, 90, 126, -54, -90, -126];

/** الاتجاهات: الزائر يختار مشكلته، والإبرة تلف للحل اللي نبدأ بيه. */
export const compass: Behavior = ({ on }) => {
  const cards = $$("[data-problem-card]");
  const hub = $("[data-problems-visual]");
  const panel = $(`.${P}resultPanel`);
  const button = panel && $<HTMLButtonElement>("button", panel);
  if (!hub || !panel || !button) return;
  let problem = "";

  cards.forEach((card, chosen) =>
    on(card, "click", () => {
      cards.forEach((other, i) => {
        other.dataset.active = String(i === chosen);
        other.setAttribute("aria-pressed", String(i === chosen));
        $(`.${P}selectionBadge`, other)?.remove();
      });
      const badge = document.createElement("span");
      badge.className = `${P}selectionBadge`;
      badge.setAttribute("aria-hidden", "true");
      const check = document.createElement("i");
      check.className = "fas fa-check";
      const label = document.createElement("span");
      label.textContent = panel.dataset.chosen ?? "";
      badge.append(check, label);
      card.append(badge);

      $$(`.${P}dialNode`).forEach((node, i) =>
        node.classList.toggle(`${P}dialNodeActive`, i === chosen),
      );
      hub.dataset.active = panel.dataset.active = "true";
      hub.style.setProperty("--dial-angle", `${ANGLES[chosen]}deg`);
      $(`.${P}problemLayout`)!.dataset.hasSelection = "true";
      $(`.${P}resultEyebrow`)!.textContent = panel.dataset.need ?? "";
      $("strong", panel)!.textContent = card.dataset.service ?? "";
      $("p", panel)!.textContent = card.dataset.answer ?? "";
      $("[class*=__label]", button)!.textContent = panel.dataset.start ?? "";
      button.disabled = false;
      problem = $("strong", card)!.textContent ?? "";
    }),
  );
  on(button, "click", () => goToContact("home-compass", { problem }));
};

/** اختيار باقة بيفتح الحجز ومعاه اسمها. */
export const offers: Behavior = ({ on }) => {
  const cards = $$(".home-offers-section__offerCard");
  for (const button of $$(".home-offers-section__offerAction"))
    on(button, "click", () => {
      for (const card of cards)
        card.dataset.selected = String(card.contains(button));
      goToContact("home-offers", {
        package: $("h3", button.closest("article")!)!.textContent ?? "",
      });
    });
};

/** خط أيقونات الخدمات: النجمة بتمشي عليه، والاختيار بينور كارت الخدمة. */
export const servicesLine: Behavior = ({ calm, on, every, fontsReady }) => {
  const line = $(".h2k");
  if (!line) return;
  const buttons = $$("button", line);
  const [path, progress] = $$<SVGPathElement>("svg:first-child path", line);
  const star = $(".h2t", line)!;
  const cards = $$("[class*=serviceList] [class*=serviceItem]");
  let current = 0;
  let auto = true;

  const centre = (button: HTMLElement) => {
    const frame = path!.parentElement!.getBoundingClientRect();
    const icon = $(".bic", button)!.getBoundingClientRect();
    return [
      icon.left + icon.width / 2 - frame.left,
      icon.top + icon.height / 2 - frame.top,
    ] as const;
  };
  const moveStar = () => {
    const [x, y] = centre(buttons[current]!);
    star.style.transform = `translate(${x}px,${y - 31}px)`;
    progress!.style.strokeDasharray = `${current} 8`;
  };
  const draw = () => {
    const points = buttons.map((button) =>
      centre(button)
        .map((n) => n.toFixed(1))
        .join(" "),
    );
    for (const shape of [path!, progress!])
      shape.setAttribute("d", `M${points.join("L")}`);
    moveStar();
  };
  const light = (index: number, move: boolean) => {
    current = index;
    buttons.forEach((button, i) => {
      button.classList.toggle("on", i === index);
      button.setAttribute("aria-pressed", String(i === index));
    });
    moveStar();
    if (!move) return;
    const card = cards[Number(buttons[index]!.dataset.sv)]!;
    for (const other of cards) other.classList.toggle("lit", other === card);
    const box = card.getBoundingClientRect();
    scrollTo({
      top: scrollY + box.top - (innerHeight - box.height) / 2,
      behavior: calm ? "auto" : "smooth",
    });
  };

  buttons.forEach((button, i) =>
    on(button, "click", () => {
      auto = false;
      light(i, true);
    }),
  );
  draw();
  light(0, false);
  on(window, "resize", draw);
  on(window, "load", draw);
  fontsReady(draw);
  if (calm) return;
  every(2200, () => {
    const box = line.getBoundingClientRect();
    if (auto && !document.hidden && box.top < innerHeight && box.bottom > 0)
      light((current + 1) % buttons.length, false);
  });
};

/** الأسئلة: سؤال واحد بس مفتوح. */
export const faq: Behavior = ({ on }) => {
  const items = $$(".home-faq-blog-section__faqItem");
  for (const item of items)
    on($("button", item)!, "click", () => {
      const open = item.dataset.open !== "true";
      for (const other of items) {
        const active = other === item && open;
        other.dataset.open = String(active);
        $("button", other)!.setAttribute("aria-expanded", String(active));
        $(".home-faq-blog-section__faqPanel", other)!.hidden = !active;
      }
    });
};

export const video: Behavior = ({ on }) => {
  const trigger = $(".home-video-dialog__trigger");
  const dialog = $<HTMLDialogElement>(".home-video-dialog__dialog");
  if (!trigger || !dialog) return;
  const frame = $("[data-video]", dialog);
  const waiting = [...(frame?.childNodes ?? [])];
  on(trigger, "click", () => {
    dialog.showModal();
    const id = frame?.dataset.video;
    if (id)
      frame.replaceChildren(player(id, $("h2", dialog)?.textContent ?? ""));
  });
  /* الفيديو بيقف لما النافذة تتقفل. */
  on(dialog, "close", () => frame?.replaceChildren(...waiting));
  on($("button", dialog)!, "click", () => dialog.close());
  on(
    dialog,
    "click",
    (event: MouseEvent) => event.target === dialog && dialog.close(),
  );
};
