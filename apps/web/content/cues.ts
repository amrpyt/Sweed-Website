import { editable } from "./editable";

/** كلام الإرشاد القصير اللي بيعرف الزائر المكان اللي يضغط عليه أو يسحبه. نفس الكلمة بتظهر في كل مكان شبهها. */
export const cues = editable("cues", {
  choose: "اضغط واختار",
  open: "اضغط وشوف التفاصيل",
  compare: "اضغط وشوف الفرق",
  answer: "اضغط وجاوب",
  ask: "اضغط على أي سؤال",
  word: "اضغط على أي كلمة",
  color: "اضغط وغير الألوان",
  drag: "حرك الدايرة وشوف الفرق",
  away: "حرك الدايرة وابعد عن اللافتة",
  swipe: "اسحب وشوف الباقي",
  of: "من",
  next: "شوف اللي بعده",
});

export type CueWords = Exclude<keyof typeof cues, "swipe" | "of" | "next">;
