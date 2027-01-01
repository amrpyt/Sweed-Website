import { $, $$, type Behavior } from "./core";
import { atTop, inView, mark, showOnly } from "./service-parts";

/** الورق بيطير للشاشة ويتسجل سطر سطر. */
export const paperToScreen: Behavior = ({ calm, every, after }) => {
  const papers = $$(".cd-h .pp p");
  const rows = $$(".br li");
  if (calm) return rows.forEach((row) => row.classList.add("in"));
  rows[0]!.classList.add("in");
  papers[0]!.classList.add("go");
  let step = 1;
  every(1050, () => {
    if (!atTop()) return;
    if (step < papers.length) {
      const row = rows[step];
      papers[step]!.classList.add("go");
      after(650, () => row?.classList.add("in"));
    } else if (step === papers.length + 2) {
      papers.forEach((paper) => paper.classList.remove("go"));
      rows.forEach((row) => row.classList.remove("in"));
      step = -1;
    }
    step++;
  });
};

/** الأنظمة الشغالة: كل تبويب رحلة، والنور بيمشي عليها خطوة خطوة. */
export const liveFlows: Behavior = ({ on, calm, every }) => {
  const tabs = $$(".fl-t button");
  const flows = $$(".fb");
  const stage = $(".fl-b")!;
  let current = 0;
  let step = 0;
  let auto = true;
  const light = () => {
    for (const node of $$(".fn", flows[current]))
      node.classList.toggle(
        "lt",
        Number(node.style.getPropertyValue("--j")) === step,
      );
  };
  const open = (index: number) => {
    current = index;
    step = 0;
    tabs.forEach((tab, i) =>
      tab.setAttribute("aria-selected", String(i === index)),
    );
    showOnly(flows, index);
    light();
  };
  tabs.forEach((tab, i) =>
    on(tab, "click", () => {
      auto = false;
      open(i);
    }),
  );
  light();
  if (calm) return;
  every(950, () => {
    const box = stage.getBoundingClientRect();
    if (document.hidden || box.top > innerHeight * 0.85 || box.bottom < 80)
      return;
    step++;
    if (step > 5 && auto && innerWidth > 860)
      return open((current + 1) % flows.length);
    if (step > 5) step = 0;
    light();
  });
};

/** الطريقين: الطلب من غير نظام بيقع، وبالنظام بيوصل. */
export const twoLanes: Behavior = ({ calm, every }) => {
  const lost = $(".ln.a")!;
  const done = $(".ln.z")!;
  const lostSteps = $$("li", lost);
  const doneSteps = $$("li", done);
  let step = calm ? 4 : 0;
  const show = () => {
    const end = step >= 4;
    mark(lostSteps, end ? -1 : step, "hit");
    mark(lostSteps, end ? 4 : -1, "die");
    mark(doneSteps, Math.min(step, 4), "hit");
    lost.classList.toggle("fin", end);
    done.classList.toggle("fin", end);
  };
  show();
  if (calm) return;
  every(900, () => {
    const box = lost.getBoundingClientRect();
    if (document.hidden || box.top > innerHeight * 0.8 || box.bottom < -300)
      return;
    step = (step + 1) % 9;
    show();
  });
};

/** الحاجات التسعة اللي بنبنيها، وشاشة كل واحدة. */
export const buildScreens: Behavior = ({ on, calm, every }) => {
  const buttons = $$(".cd-l button");
  const screens = $$(".cd-v article");
  const stage = $(".cd-v")!;
  let current = 0;
  let auto = true;
  const open = (index: number) => {
    current = index;
    mark(buttons, index);
    showOnly(screens, index);
  };
  buttons.forEach((button, i) =>
    on(button, "click", () => {
      auto = false;
      open(i);
      if (innerWidth <= 720)
        stage.scrollIntoView({
          block: "center",
          behavior: calm ? "auto" : "smooth",
        });
    }),
  );
  if (!calm)
    every(3600, () => {
      if (auto && innerWidth > 1000 && inView($(".cd-c")!, 0.5, 0.4))
        open((current + 1) % buttons.length);
    });
};

/** تجربة الرد: السؤال بيتبعت، والرد بيتكتب بعده. */
export const replyDemo: Behavior = ({ on, calm, after }) => {
  const chat = $(".ms")!;
  const say = (className: string, text: string | null) => {
    const line = document.createElement("p");
    line.className = className;
    line.textContent = text;
    chat.append(line);
    chat.scrollTop = chat.scrollHeight;
    return line;
  };
  for (const button of $$(".qs button"))
    on(button, "click", () => {
      say("u", button.textContent);
      const answer = say("o dt", "...");
      after(calm ? 0 : 750, () => {
        answer.classList.remove("dt");
        answer.textContent = button.dataset.r ?? "";
        chat.scrollTop = chat.scrollHeight;
      });
    });
};
