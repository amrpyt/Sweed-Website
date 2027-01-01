import { $, $$, goTo, type Behavior } from "./core";
import { press, replay, words } from "./service-parts";

const SHOWN = 3;

/** بيوحد أشكال الحروف عشان البحث يلاقي الكلمة مهما اتكتبت. */
const plain = (text: string) =>
  text
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase()
    .trim();

/** البحث، ونجوم المواضيع، والترتيب، وزرار الباقي. */
export const finder: Behavior = ({ on, calm, cleanup }) => {
  const grid = $("#artGrid")!;
  const cards = $$(".ac", grid);
  const field = $<HTMLInputElement>("#artSearch")!;
  const hero = $(".ah")!;
  const empty = $("#artEmpty")!;
  const emptyTitle = $("h3", empty)!;
  const more = $(".al-m")!;
  const count = $("#artN")!;
  const topics = $$(".cs button");
  const sorts = $$(".al-t button");
  const [one, two, many] = words(count);
  const [notFound, notYet] = words(emptyTitle);
  let topic = "all";
  let query = "";
  let sort = "o";
  let all = false;
  let seek: ReturnType<typeof setTimeout>;
  cleanup(() => clearTimeout(seek));

  const show = (moving = true) => {
    const found = cards
      .filter(
        ({ dataset }) =>
          (topic === "all" || dataset.c!.split(" ").includes(topic)) &&
          plain(dataset.w!).includes(plain(query)),
      )
      .sort((a, b) =>
        sort === "o"
          ? Number(b.dataset.o) - Number(a.dataset.o)
          : Number(a.dataset.m) - Number(b.dataset.m),
      );
    for (const card of cards) {
      card.classList.add("hide");
      card.classList.remove("in");
    }
    found.forEach((card, i) => {
      grid.append(card);
      if (!all && i >= SHOWN) return;
      card.classList.remove("hide");
      if (!moving || calm) return;
      (card.firstElementChild as HTMLElement).style.animationDelay =
        `${i * 70}ms`;
      replay(card, "in");
      card.classList.add("in");
    });
    more.hidden = all || found.length <= SHOWN;
    empty.hidden = found.length > 0;
    if (!found.length)
      emptyTitle.textContent =
        (query ? notFound?.replace("{q}", query) : notYet) ?? "";
    count.textContent =
      [undefined, one, two][found.length] ??
      (found.length ? many!.replace("{n}", String(found.length)) : "");
  };
  const pick = (name: string) => {
    topic = name;
    press(
      topics,
      topics.findIndex((button) => button.dataset.t === name),
    );
  };
  const find = (value: string, jump = false) => {
    query = value;
    all = Boolean(value.trim());
    pick("all");
    replay(hero, "seek");
    hero.classList.add("seek");
    clearTimeout(seek);
    seek = setTimeout(() => hero.classList.remove("seek"), 900);
    show();
    if (jump) goTo($(".al-t")!, calm);
  };

  for (const button of topics)
    on(button, "click", () => {
      query = field.value = "";
      pick(button.dataset.t!);
      show();
      const strip = button.closest(".cs")!;
      strip.scrollTo({
        left: -(
          strip.scrollWidth -
          button.offsetLeft -
          button.offsetWidth / 2 -
          strip.clientWidth / 2
        ),
        behavior: calm ? "auto" : "smooth",
      });
    });
  sorts.forEach((button, i) =>
    on(button, "click", () => {
      sort = button.dataset.s!;
      press(sorts, i);
      show();
    }),
  );
  on($("#artMore")!, "click", () => {
    all = true;
    show();
  });
  on(field, "input", () => find(field.value));
  on(field, "keydown", (event: KeyboardEvent) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    find(field.value, true);
  });
  on($("#artGo")!, "click", () =>
    field.value.trim() ? find(field.value, true) : field.focus(),
  );
  for (const button of $$("[data-q]"))
    on(button, "click", () => {
      field.value = button.dataset.q!;
      find(field.value, true);
    });
  show(false);
  pick("all");
};

/** الخط اللي بيوصل نجوم المواضيع ببعض. */
export const topicLine: Behavior = ({ on, fontsReady }) => {
  const strip = $(".cs-in")!;
  const line = $(".cs-l path")!;
  const draw = () => {
    const box = strip.getBoundingClientRect();
    const points = $$("i", strip).map((star) => {
      const place = star.getBoundingClientRect();
      const x = place.left + place.width / 2 - box.left;
      const y = place.top + place.height / 2 - box.top;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    line.setAttribute("d", `M${points.join("L")}`);
  };
  draw();
  on(window, "resize", draw);
  fontsReady(draw);
};

/** المشكلة بتتختار، والبوصلة بتلف، والمظروف بيفتح على المقال. */
export const envelope: Behavior = ({ on, calm, cleanup }) => {
  const cover = $(".ev")!;
  const compass = $(".apd")!;
  const problems = $$(".ap-l button");
  const pictures = $$<HTMLImageElement>("#artPics img");
  const letter = $<HTMLAnchorElement>(".ev-p", cover)!;
  const picture = $<HTMLImageElement>("img", letter)!;
  let timer: ReturnType<typeof setTimeout>;
  cleanup(() => clearTimeout(timer));
  const put = (index: number) => {
    const { h = "", c = "", n = "" } = problems[index]!.dataset;
    const { srcset, src } = pictures[index]!;
    letter.href = h;
    picture.srcset = srcset;
    picture.src = src;
    $("small", letter)!.textContent = c;
    $("b", letter)!.textContent = n;
  };
  press(
    problems,
    problems.findIndex((problem) => problem.classList.contains("on")),
  );
  problems.forEach((problem, i) =>
    on(problem, "click", () => {
      press(problems, i);
      if (innerWidth < 1024) goTo($(".ap-s")!, calm);
      if (calm) return put(i);
      cover.classList.remove("open");
      replay(compass, "come");
      compass.classList.add("come");
      clearTimeout(timer);
      timer = setTimeout(() => {
        put(i);
        cover.classList.add("open");
      }, 620);
    }),
  );
};
