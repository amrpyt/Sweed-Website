import type { ReactNode } from "react";
import type { ContactContent } from "@content/pages/contact";
import { RouteStar } from "@/features/site/art";
import type { Answers, QuestionKey } from "./use-booking";

type Content = ContactContent["booking"];

/** كلام الزائر في الجواب، بيتكتب من إجاباته. */
function letterWords(c: Content, { choices, details, picks }: Answers) {
  const said = (name: QuestionKey) => {
    const choice = choices[name];
    if (!choice) return "";
    const option = c.questions.find((item) => item.key === name)!.options[
      choice.option
    ]!;
    if ("other" in option) return choice.text.trim();
    if ("packages" in option)
      return choice.pack === undefined
        ? option.letter
        : option.packages[choice.pack]!.letter;
    return option.letter;
  };
  return {
    n: details.n.trim(),
    sec: details.a.trim() || said("sec"),
    stg: said("stg"),
    goal: said("goal"),
    pain: said("pain"),
    need: said("need"),
    who: said("who"),
    day: picks.day?.letter ?? "",
    hour: picks.hour?.letter ?? "",
    place: picks.place?.letter ?? "",
  };
}

export function BookingLetter({
  c,
  answers,
  dove,
}: {
  c: Content;
  answers: Answers;
  dove: ReactNode;
}) {
  const words = letterWords(c, answers);
  /* المفتاح بيتغير مع الكلمة عشان حركة الكتابة تشتغل من الأول. */
  const word = (name: keyof typeof words) => (
    <i
      key={`${name}${words[name]}`}
      className={words[name] ? "kb f" : "kb"}
      data-b={name}
    >
      {words[name]}
    </i>
  );
  const t = c.letter;
  return (
    <div className="kl-w">
      <div className="kl" aria-label={t.ariaLabel}>
        <div className="kl-s">
          <RouteStar className="st4" />
          <small>{t.stamp}</small>
        </div>
        <p>{t.hello}</p>
        <p>
          {t.me} {word("n")}
          {t.project} {word("sec")}
        </p>
        <p>
          {t.stage} {word("stg")}
          {t.goal} {word("goal")}
        </p>
        <p>
          {t.pain} {word("pain")}
          {t.need} {word("need")}
        </p>
        <p>
          {t.decision} {word("who")}
        </p>
        <p>
          {t.time} {word("day")} {word("hour")} {word("place")}
        </p>
        <p className="kl-e">{t.end}</p>
      </div>
      <div className="kl-v" aria-hidden="true">
        <span />
      </div>
      {dove}
    </div>
  );
}
