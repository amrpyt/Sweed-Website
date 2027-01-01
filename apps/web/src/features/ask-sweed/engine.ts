import bank from "../../../content/ask-sweed.json";

/*
 * اسأل سويد: بنك أسئلة محفوظ ومطابقة لكلام الزائر. مفيش ذكاء اصطناعي ومفيش
 * تكلفة تشغيل. السؤال اللي مش في البنك بيتقال عليه كده ويروح للواتساب.
 */
type Question = { i: string; q: string; v: string; a: string; n: string[][] };
type Handoff = { i: string; k: string; a: string };
export type Option = { label: string; to: string };
export type Reply = { text: string; options: Option[] };

const questions: Question[] = bank.q;
const handoffs: Handoff[] = bank.r;
const byId = new Map(questions.map((question) => [question.i, question]));
const UNKNOWN = "RW16";

export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064b-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/(.)\1{2,}/g, "$1")
    .replace(/[^\u0621-\u064aa-z0-9]+/g, " ")
    .trim();

const STOP = new Set(
  "انا انت انتو انتوا احنا في من علي عن ده دي دا هو هي يا لو و او ان مع بس كده يعني هل ما لا اه عندي عندكم ممكن عايز عاوز محتاج حاجه اي كل فيه فيها ليا بتاعي بتاع الي اللي ايه بيه".split(
    " ",
  ),
);

const stem = (word: string) => {
  let x = word;
  if (x.length > 4) x = x.replace(/^(وال|بال|فال|لل|ال)/, "");
  if (x.length > 4) x = x.replace(/^[بهتي](?=..)/, "");
  if (x.length > 4) x = x.replace(/^[تينم](?=...)/, "");
  if (x.length > 4) x = x.replace(/(كوا|كم|وا|ين|ات|ها|نا|يه)$/, "");
  if (x.length > 3) x = x.replace(/[يهك]$/, "");
  return x;
};

const tokens = (text: string) => {
  const words = normalize(text).split(" ").filter(Boolean);
  const kept = words.filter((word) => !STOP.has(word));
  return (kept.length ? kept : words).map(stem);
};

const pairs = (text: string) =>
  Array.from({ length: Math.max(0, text.length - 1) }, (_, i) =>
    text.slice(i, i + 2),
  );

/** 1 نفس الكلمة، و0.8 قريبة منها في الكتابة، و0 مختلفة. */
const likeness = (a: string, b: string) => {
  if (a === b) return 1;
  if (
    a.length < 4 ||
    b.length < 4 ||
    a[0] !== b[0] ||
    Math.abs(a.length - b.length) > 2
  )
    return 0;
  const left = pairs(a);
  const right = pairs(b);
  const total = left.length + right.length;
  let shared = 0;
  for (const pair of left) {
    const at = right.indexOf(pair);
    if (at < 0) continue;
    shared++;
    right.splice(at, 1);
  }
  return (2 * shared) / total >= 0.74 ? 0.8 : 0;
};
const closest = (word: string, among: string[]) =>
  among.reduce((best, other) => Math.max(best, likeness(word, other)), 0);

const patterns = questions.flatMap((question) =>
  [question.q, ...question.v.split("|")].map((text) => ({
    id: question.i,
    text: normalize(text),
    tokens: tokens(text),
  })),
);
const frequency = new Map<string, number>();
for (const pattern of patterns)
  for (const token of new Set(pattern.tokens))
    frequency.set(token, (frequency.get(token) ?? 0) + 1);
const weight = (token: string) =>
  1 / Math.sqrt(frequency.get(token) || 1) + 0.25;

const triggers = handoffs.flatMap((handoff) =>
  handoff.k
    .split("|")
    .filter(Boolean)
    .map((key) => ({
      handoff,
      size: normalize(key).length,
      tokens: normalize(key).split(" ").map(stem),
    })),
);

/** الكلام المكتوب في البنك بالحرف بيروح لصاحبه على طول، من غير مقارنة. */
const exact = new Map([
  ...patterns.map(({ id, text }) => [text, id] as const),
  ...handoffs.flatMap(({ i, k }) =>
    k
      .split("|")
      .filter(Boolean)
      .map((key) => [normalize(key), i] as const),
  ),
]);

/** رقم أقرب إجابة في البنك، أو رقم التحويل لشخص. */
export function findAnswer(text: string): string {
  const clean = normalize(text);
  const known = exact.get(clean);
  if (known) return known;
  const asked = tokens(text);
  const words = clean.split(" ").map(stem);
  if (!asked.length) return UNKNOWN;

  let best = "";
  let score = 0;
  for (const pattern of patterns) {
    let hit = 0;
    let total = 0;
    for (const token of pattern.tokens) {
      total += weight(token);
      hit += closest(token, asked) * weight(token);
    }
    let used = 0;
    let available = 0;
    for (const token of asked) {
      available += weight(token);
      used += closest(token, pattern.tokens) * weight(token);
    }
    let value = (0.55 * hit) / total + (0.45 * used) / available;
    if (pattern.text === clean) value += 0.5;
    else if (
      pattern.text.length > 5 &&
      ` ${clean} `.includes(` ${pattern.text} `)
    )
      value += 0.22;
    if (value > score) {
      score = value;
      best = pattern.id;
    }
  }

  let handoff: Handoff | null = null;
  let longest = 0;
  for (const trigger of triggers)
    for (let i = 0; i + trigger.tokens.length <= words.length; i++) {
      const matches = trigger.tokens.every(
        (token, j) =>
          words[i + j] === token ||
          (token.length > 4 && likeness(words[i + j]!, token) > 0),
      );
      if (matches && trigger.size > longest) {
        longest = trigger.size;
        handoff = trigger.handoff;
      }
    }

  if (handoff) {
    /* الأسعار والخصم والدفع بيتحولوا لشخص إلا لو السؤال عن طريقة التسعير نفسها. */
    const answerWins = /^RW0[123]$/.test(handoff.i)
      ? /^AQ(15|43|65|75)$/.test(best) && score >= 0.6
      : score >= 1.15;
    if (!best || !answerWins) return handoff.i;
  }
  return best && score >= 0.56 ? best : UNKNOWN;
}

const toOptions = (list: string[][]): Option[] =>
  list.map(([label, to]) => ({ label: label!, to: to! }));

export const greeting: Reply = { text: bank.h, options: toOptions(bank.s) };

export function replyFor(id: string): Reply {
  const question = byId.get(id);
  if (question) return { text: question.a, options: toOptions(question.n) };
  const handoff =
    handoffs.find((item) => item.i === id) ??
    handoffs.find((item) => item.i === UNKNOWN)!;
  if (handoff.i === "RW14")
    return { text: handoff.a, options: toOptions(bank.s.slice(0, 3)) };
  const next: Record<string, string[][]> = {
    RW16: [
      ["ابعت سؤالي على الواتساب", "wa"],
      ["محتار ومش عارف محتاج إيه", "AQ34"],
      ["أحجز ساعة مع استشاري", "book"],
    ],
    RW01: [
      ["ابعت على الواتساب", "wa"],
      ["السعر بيتحدد إزاي", "AQ65"],
      ["أحجز جلسة وآخد عرض", "book"],
    ],
  };
  return {
    text: handoff.a,
    options: toOptions(
      next[handoff.i === "RW02" ? "RW01" : handoff.i] ?? [
        ["ابعت على الواتساب", "wa"],
        ["عندي سؤال تاني", "AQ34"],
      ],
    ),
  };
}
