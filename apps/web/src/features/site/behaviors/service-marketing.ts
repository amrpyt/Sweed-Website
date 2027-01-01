import { $, $$, type Behavior } from "./core";
import { choice, words } from "./service-parts";

const MOON = 164;

/** القمر بيكمل مع أيام الشهر، وكل مرحلة بتظهر في يومها. */
export const monthMoon: Behavior = ({ calm, every }) => {
  const days = $$<SVGElement>(".dy");
  const marks = $$<SVGElement>(".mk-h .ev");
  const moon = $<SVGPathElement>(".mk-h .lt")!;
  const day = $(".mk-h b")!;
  const note = $(".mk-h p span")!;
  const label = day.textContent?.split(" ")[0];
  /* كل جملة أولها رقم اليوم اللي بتبدأ فيه. */
  const stages = words(note).map((line) => {
    const space = line.indexOf(" ");
    return { from: Number(line.slice(0, space)), text: line.slice(space + 1) };
  });
  const show = (today: number) => {
    for (const mark of marks)
      mark.classList.toggle("on", Number(mark.dataset.n) <= today);
    const part = today / 30;
    const curve = Math.abs(1 - 2 * part) * MOON;
    moon.setAttribute(
      "d",
      `M0-${MOON}A${MOON} ${MOON} 0 0 1 0 ${MOON}A${curve} ${MOON} 0 0 ${part < 0.5 ? 0 : 1} 0-${MOON}Z`,
    );
    days.forEach((dot, i) => {
      dot.classList.toggle("on", i < today - 1);
      dot.classList.toggle("now", i === today - 1);
    });
    day.textContent = `${label} ${today}`;
    note.textContent =
      stages.findLast((stage) => stage.from <= today)?.text ?? "";
  };
  let today = 12;
  let wait = 0;
  show(today);
  if (!calm)
    every(420, () => {
      if (document.hidden || wait-- > 0) return;
      today = (today % 30) + 1;
      show(today);
      if (stages.some((stage) => stage.from === today))
        wait = today === 30 ? 5 : 2;
    });
};

/** 4 أسئلة، والرد على حسب اللي مش عارفه. */
export const fourQuestions: Behavior = ({ on }) => {
  const questions = $$(".mk-q article");
  const note = $(".mk-a")!;
  const [, three, two, one, known, dark, blind] = words(note);
  for (const question of questions) {
    const buttons = $$("button", question);
    for (const button of buttons)
      on(button, "click", () => {
        question.dataset.v = button.dataset.a;
        for (const other of buttons)
          other.classList.toggle("on", other === button);
        const answered = questions.filter((item) => item.dataset.v).length;
        const unknown = questions.filter(
          (item) => item.dataset.v === "0",
        ).length;
        note.textContent =
          (answered < questions.length
            ? [three, two, one][answered - 1]
            : unknown === 0
              ? known
              : unknown < 3
                ? dark
                : blind) ?? "";
      });
  }
};

/** المستويات التلاتة، والضغط على حاجة بينور أيامها في الشهر. */
export const monthPlans: Behavior = (live) => {
  const { on } = live;
  const plans = $$(".mk-l");
  choice(live, ".mk-s", ({ dataset }) => {
    for (const plan of plans) plan.hidden = plan.dataset.l !== dataset.l;
  });
  for (const plan of plans) {
    const days = $$(".mk-c li", plan);
    const buttons = $$(".mk-r button", plan);
    let chosen: string | undefined;
    const light = (kind?: string) => {
      plan.classList.toggle("f", Boolean(kind));
      for (const day of days)
        day.classList.toggle(
          "hit",
          kind === "camp" ? Boolean($("u", day)) : day.dataset.t === kind,
        );
    };
    for (const button of buttons) {
      const kind = button.dataset.t;
      on(button, "mouseenter", () => kind && light(kind));
      on(button, "mouseleave", () => light(chosen));
      on(button, "click", () => {
        chosen = !kind || chosen === kind ? undefined : kind;
        for (const other of buttons)
          other.classList.toggle("on", Boolean(chosen) && other === button);
        light(chosen);
      });
    }
  }
};
