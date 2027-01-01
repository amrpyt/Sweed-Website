import { $, $$, goTo, type Behavior } from "./core";
import { toast } from "./toast";

const field = () => $<HTMLInputElement>('.cf [name="o"]');

/** أي زرار اختيار بيكتب اسم العرض في الفورم وينزل الزائر عليه. */
export const offerPick: Behavior = ({ on, calm }) => {
  const form = $("#offers-cta");
  if (!form) return;
  on(document, "click", (event: MouseEvent) => {
    const from = event.target as HTMLElement;
    const button = from.closest<HTMLElement>("[data-pick]");
    if (button && !button.closest("[data-moved=true]")) {
      const input = field();
      if (input) input.value = button.dataset.pick ?? "";
      goTo(form, calm);
      toast(`${$(".cf")?.dataset.picked} ${button.dataset.pick}`);
    }
    if (from.closest("[data-go=cta]")) goTo(form, calm);
  });
};

/** 3 أسئلة، والترشيح باقة من التلاتة ومعاها الخدمة اللي الزائر محتاجها. */
export const offerQuiz: Behavior = ({ on, calm, after }) => {
  const card = $(".qz-card");
  if (!card) return;
  const road = $(".qz-road", card)!;
  const steps = $$(".qz-s", card);
  const result = $(".qz-r", card)!;
  const back = $<HTMLButtonElement>(".qz-back", card)!;
  const needle = $(".qr .nd", card);
  const packages = $$("#main-packages .pk");
  const services = $$(".tb-in button").slice(1);
  const answers: number[] = [];
  let current = 0;

  const recommend = () => {
    const [need = 0, stage = 0, start = 0] = answers;
    const pack = packages[stage];
    if (!pack) return;
    const words = result.dataset;
    const name = `${words.package} ${$("h3", pack)!.textContent}`;
    const when = words.starts!.split("|")[start];
    const about = need
      ? `${words.with}${services[need]!.textContent}`
      : $("h3 + i", pack)!.textContent;
    $(".qz-ic", result)!.replaceChildren($(".pk-i svg", pack)!.cloneNode(true));
    $("h3", result)!.textContent = name;
    $(".qz-win p", result)!.textContent = `${about}، ${when}`;
    const input = field();
    if (input) input.value = name;
  };

  const show = (step: number) => {
    current = step;
    steps.forEach((item, i) => item.classList.toggle("on", i === step));
    result.classList.toggle("on", step === steps.length);
    road.style.setProperty("--p", String(step));
    $$("i", road).forEach((dot, i) => dot.classList.toggle("on", i <= step));
    back.hidden = step === 0;
    needle?.style.setProperty("--n", `${[-150, -95, -45, 0][step]}deg`);
    if (step === steps.length) recommend();
  };

  steps.forEach((step, i) => {
    const buttons = $$("button", step);
    for (const button of buttons)
      on(button, "click", () => {
        for (const other of buttons)
          other.classList.toggle("sel", other === button);
        answers[i] = Number(button.dataset.v);
        after(calm ? 0 : 260, () => show(i + 1));
      });
  });
  on(back, "click", () => show(current - 1));
  on($("[data-go=pk]", result)!, "click", () => {
    packages.forEach((pack, i) =>
      pack.classList.toggle("sel", i === answers[1]),
    );
    goTo($("#main-packages")!, calm);
  });
  show(0);
};

/** جدول مقارنة الباقات. */
export const packageCompare: Behavior = ({ on }) => {
  const dialog = $<HTMLDialogElement>("#cmp");
  const open = $("#cmpOpen");
  if (!dialog || !open) return;
  on(open, "click", () => dialog.showModal());
  on($("header button", dialog)!, "click", () => dialog.close());
  on(dialog, "click", (event: MouseEvent) => {
    if (event.target === dialog) dialog.close();
  });
};

/** الكل بيمشي لوحده، وكل خدمة بتعرض عروضها التلاتة جنب بعض. */
export const offerTabs: Behavior = ({ on, calm, cleanup }) => {
  const all = $("#ofAll");
  const three = $("#ofThree");
  if (!all || !three) return;
  const cards = $$(".sl-track > .oc", all).map(
    (card) => card.cloneNode(true) as HTMLElement,
  );
  const tabs = $$(".tb-in button");
  for (const tab of tabs) {
    tab.setAttribute("aria-pressed", String(tab.classList.contains("on")));
    on(tab, "click", () => {
      for (const other of tabs) {
        other.classList.toggle("on", other === tab);
        other.setAttribute("aria-pressed", String(other === tab));
      }
      const row = tab.parentElement!;
      row.scrollTo({
        left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
        behavior: calm ? "auto" : "smooth",
      });
      const key = tab.dataset.t;
      all.hidden = key !== "all";
      three.hidden = key === "all";
      three.replaceChildren(
        ...cards
          .filter((card) => card.dataset.c === key)
          .sort((a, b) => Number(a.dataset.l) - Number(b.dataset.l)),
      );
    });
  }
  cleanup(() => three.replaceChildren());
};

/** العداد بيحسب لحد تاريخ نهاية العرض، والعرض اللي خلص بيختفي. */
export const countdowns: Behavior = ({ calm, every, watch }) => {
  const now = Date.now();
  const clocks = $$(".cd").map((clock) => ({
    clock,
    numbers: $$("b", clock),
    days: $("[data-d]", clock.parentElement!),
    end: Number(clock.dataset.end) || now + Number(clock.dataset.days) * 864e5,
    dated: Boolean(clock.dataset.end),
  }));
  const tick = () => {
    for (const { clock, numbers, days, end, dated } of clocks) {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000) - 1);
      const parts = [
        Math.floor(left / 86400),
        Math.floor(left / 3600) % 24,
        Math.floor(left / 60) % 60,
        left % 60,
      ];
      parts.forEach((part, i) => {
        numbers[i]!.textContent = String(part).padStart(2, "0");
      });
      if (days && dated) days.textContent = String(parts[0]);
      if (dated && !left) clock.closest<HTMLElement>(".tk")!.hidden = true;
    }
  };
  tick();
  every(1000, tick);

  const ring = $(".rg");
  const arc = ring && $<SVGElement>(".p", ring);
  if (!ring || !arc) return;
  arc.style.strokeDashoffset = calm ? "8" : "100";
  watch(
    ([entry]) => {
      if (entry?.isIntersecting) arc.style.strokeDashoffset = "8";
    },
    { threshold: 0.25 },
  ).observe(ring);
};
