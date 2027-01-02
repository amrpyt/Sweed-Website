import bookingFields from "../../../content/booking-fields.json";
import flow from "../../../content/whatsapp-flow.json";
import { findAnswer, replyFor } from "../ask-sweed/engine";

/*
 * محرك قايمة واتساب. كل الكلام والانتقالات من content/whatsapp-flow.json، والملف ده بيطبق
 * الشروط اللي مكتوبة في خانة when بس. دالة واحدة من غير قاعدة ولا شبكة، فنفس المحرك شغال
 * في الاستقبال الحقيقي وفي محاكي اللوحة.
 */

type Option = { title: string; description?: string; goes_to: string };
type Node = { id: string; type: string; text: string; list_button?: string; options: Option[] };
const nodes = new Map<string, Node>(flow.messages.map((message) => [message.id, message]));
const node = (id: string) => nodes.get(id)!;

export type Slot = { title: string; date: string; hour: string };
export type Row = { id: string; title: string; description?: string };
export type Outgoing = {
  text: string;
  buttons?: Row[];
  list?: { button: string; rows: Row[] };
  link?: { title: string; url: string };
};
export type Input = { type: "choice"; id: string } | { type: "text"; text: string } | { type: "media" };

const QUESTIONS = { WM10: "sec", WM11: "stg", WM12: "goal", WM13: "who" } as const;
type QuestionKey = (typeof QUESTIONS)[keyof typeof QUESTIONS];
type Answer = { shown: string; value: string; text?: string };

export type State = {
  /** آخر سؤال اتبعت، أو human لو شخص ماسك المحادثة، أو end. */
  at: string;
  page?: string;
  need?: string;
  detail?: string;
  deadline?: string;
  answers: Partial<Record<QuestionKey, Answer>>;
  /** خانة مستنية كلام مكتوب: حاجة تانية، أو شكوى، أو ميعاد التواصل. */
  awaiting?: { kind: "other" | "complaint" | "time"; from?: string };
  /** أقرب ميعادين اتعرضوا، واللي العميل اختاره. */
  offered?: Slot[];
  slot?: Slot;
  place?: string;
  contactWay?: string;
  name?: string;
  consent?: "all" | "this";
  typed: string[];
  vague: number;
  stopped?: boolean;
};

export type Outcome = {
  state: State;
  send: Outgoing[];
  /** شخص لازم يدخل، والسبب. */
  handover?: string;
  /** الطلب كمل ومحتاج يتسجل. */
  complete?: boolean;
};

export type Context = {
  now: number;
  site: string;
  address: string;
  slots: Slot[];
  /**
   * معادلة النقاط مش موجودة في الملفات المعتمدة. لحد ما تتحدد كل العملاء بيروحوا لمراجعة
   * مدير المبيعات، والمحاكي بس بيقدر يجرب الطريقين التانيين.
   */
  band?: "session" | "review" | "later";
};

const fresh = (): State => ({ at: "", answers: {}, typed: [], vague: 0 });

const normal = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u064b-\u065f\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOP = new Set(["وقف", "الغاء", "stop"]);
const PRICE = /(^| )(بكام|سعر|السعر|اسعار|الاسعار|سعره|خصم|تقسيط|قسط|الدفع)( |$)/;
const PERSON = /(حد من الفريق|عايز اكلم حد|عايزه اكلم حد|اكلم موظف|اكلم حد|موظف خدمه|خدمه العملاء)/;
const COMPLAINT = /(^| )(شكوي|اشتكي|متضايق|متضايقه|زعلان|زعلانه|مش راضي|مش راضيه|مقصرين|اتاخرتوا|اتاخرتو)( |$)/;

/** التحية بيترد عليها بمثلها، وبعدها رسالتنا. */
const HELLO: [RegExp, string][] = [
  [/(^| )صباح (الخير|النور)( |$)/, "صباح النور"],
  [/(^| )مساء (الخير|النور)( |$)/, "مساء النور"],
  [/(^| )(ال)?سلام عليكم( |$)/, "وعليكم السلام"],
];
const helloFor = (words: string) => HELLO.find(([said]) => said.test(words))?.[1];

/** من السبت للخميس، من 10 الصبح لـ 7 بالليل بتوقيت القاهرة. */
export function isOpen(now: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)!.value;
  return part("weekday") !== "Fri" && Number(part("hour")) >= 10 && Number(part("hour")) < 19;
}

const rowsOf = (id: string, options: Option[]): Row[] =>
  options.map(({ title, description }, i) => ({ id: `${id}:${i}`, title, ...(description ? { description } : {}) }));

function show(id: string, text = node(id).text, rows = rowsOf(id, node(id).options)): Outgoing {
  if (!rows.length) return { text };
  return node(id).type === "قايمة"
    ? { text, list: { button: node(id).list_button!, rows } }
    : { text, buttons: rows.map(({ id: key, title }) => ({ id: key, title })) };
}

/** بداية المحادثة من صفحة معينة في الموقع، حسب الجدول المعتمد. */
function entry(text: string): { start: string; page?: string } {
  const page = /بكلمكم من صفحة (.+)$/.exec(text)?.[1]?.trim();
  const found = page && flow.entry_from_page.find((item) => item.page === page);
  return { start: found ? found.start : "WM01", page };
}

const [askName = "", askConsent = ""] = node("WM17").text.split("\n");

function goTo(state: State, target: string, context: Context): Outcome {
  const at = (id: string, send = show(id)): Outcome => ({ state: { ...state, at: id, awaiting: undefined }, send: [send] });
  const human = (reason: string, send: Outgoing[] = []): Outcome => ({
    state: { ...state, at: "human", awaiting: undefined },
    send,
    handover: reason,
  });

  switch (target) {
    case "WM01":
      /* برة المواعيد نفس القايمة بكلام WM27. */
      return at("WM01", show("WM01", isOpen(context.now) ? undefined : node("WM27").text));
    case "WM11":
      /* المشروع الجديد مرحلته معروفة، فالسؤال بيتخطى. */
      if (state.need === node("WM01").options[0]!.title) {
        const answers = { ...state.answers, stg: answerOf("WM11", 2) };
        return goTo({ ...state, answers }, "WM12", context);
      }
      return at("WM11");
    case "WM14": {
      const offered = context.slots.slice(0, 2);
      const last = node("WM14").options[2]!;
      const rows = [...offered.map(({ title }, i) => ({ id: `WM14:${i}`, title })), { id: "WM14:2", title: last.title }];
      return { state: { ...state, at: "WM14", offered }, send: [show("WM14", undefined, rows)] };
    }
    case "WM17": {
      if (state.name && state.consent) return goTo(state, "WM18 أو WM32", context);
      if (state.name) return at("WM17", show("WM17", askConsent));
      if (state.consent) return at("WM17", { text: askName });
      return at("WM17");
    }
    case "WM18 أو WM32": {
      if (!state.name || !state.consent) return goTo(state, "WM17", context);
      const id = state.slot ? "WM18" : "WM32";
      let text = node(id).text.replace("يا فلان", `يا ${state.name}`);
      if (state.slot) {
        const [day, ...hour] = state.slot.title.split(" ");
        text = text.replace("يوم كذا الساعة كذا", `يوم ${day} الساعة ${hour.join(" ")}`);
        /* لينك زووم بيتبعت من شخص، لأنه لسه ما اتعملش. والعنوان بيتكتب على طول. */
        text = text.replace(
          "ده لينك الجلسة، أو عنوان المقر لو هتشرفنا. ",
          state.place === node("WM16").options[1]!.title ? `عنوان المقر: ${context.address}. ` : "",
        );
      }
      return { state: { ...state, at: "human" }, send: [{ text }], handover: id === "WM18" ? "booked" : "review", complete: true };
    }
    case "WM21":
      return at(isOpen(context.now) ? "WM21" : "WM28");
    case "WM22":
      return { state: { ...state, at: "WM22", awaiting: { kind: "complaint" } }, send: [show("WM22")] };
    case "WM25":
      return human("vague", [show("WM25")]);
    case "نقاط":
      return goTo(state, { session: "WM14", review: "WM15", later: "WM31" }[context.band ?? "review"], context);
    case "شخص":
      return human("person");
    case "مهمة":
      return human("callback");
    case "مهمة بالميعاد اللي يكتبه":
      /* سؤال الميعاد نفسه هو آخر جملة في WM28. */
      return { state: { ...state, awaiting: { kind: "time" } }, send: [{ text: node("WM28").text.split(". ").at(-1)! }] };
    case "نهاية":
      return { state: { ...state, at: "end" }, send: [] };
    default:
      return at(target);
  }
}

/** الإجابة بقيمة السي ار ام. ترتيب الاختيارات في القايمة هو نفس ترتيبها في فورم الحجز. */
function answerOf(id: keyof typeof QUESTIONS, index: number, text?: string): Answer {
  const field = bookingFields.find(({ key }) => key === QUESTIONS[id])!;
  const option = (field.options as { value: string }[])[index]!;
  return { shown: node(id).options[index]!.title, value: option.value, ...(text ? { text } : {}) };
}

function choose(state: State, id: string, index: number, context: Context): Outcome | undefined {
  const option = nodes.get(id)?.options[index];
  if (!option) return undefined;
  const next = { ...state, awaiting: undefined };

  if (id === "WM01") {
    const need = option.goes_to === "WM20" ? state.need : option.title;
    return goTo({ ...next, need, detail: undefined, deadline: undefined }, option.goes_to, context);
  }
  if (/^WM0[2-8]$/.test(id)) return goTo({ ...next, detail: option.title }, option.goes_to, context);
  if (id === "WM09") return goTo({ ...next, deadline: option.title }, option.goes_to, context);
  if (id in QUESTIONS) {
    const question = id as keyof typeof QUESTIONS;
    /* حاجة تانية: العميل يكتبها في سطر الأول. والوصف نفسه هو الطلب. */
    if (option.description?.startsWith("اكتبها"))
      return {
        state: { ...next, at: id, awaiting: { kind: "other", from: id } },
        send: [{ text: option.description }],
      };
    return goTo({ ...next, answers: { ...state.answers, [QUESTIONS[question]]: answerOf(question, index) } }, option.goes_to, context);
  }
  const link = (path: string): Outcome => ({
    state: { ...next, at: "end" },
    send: [{ text: option.title, link: { title: option.title, url: `${context.site}${path}` } }],
  });
  switch (id) {
    case "WM14": {
      const slot = state.offered?.[index];
      return slot ? goTo({ ...next, slot }, option.goes_to, context) : link("/contact");
    }
    case "WM15":
      return goTo({ ...next, contactWay: option.title }, option.goes_to, context);
    case "WM16":
      return goTo({ ...next, place: option.title }, option.goes_to, context);
    case "WM17":
      return goTo({ ...next, consent: index ? "this" : "all" }, "WM18 أو WM32", context);
    case "WM21":
    case "WM28":
      return goTo({ ...next, contactWay: option.title }, option.goes_to, context);
    case "WM26":
    case "WM29":
      if (option.goes_to === "نفس السؤال") return repeat(next, context);
      return goTo(next, option.goes_to, context);
    case "WM31":
      return index === 0 ? link("/articles") : goTo(next, option.goes_to, context);
    default:
      return goTo(next, option.goes_to, context);
  }
}

/** السؤال اللي العميل وقف عنده. */
function repeat(state: State, context: Context): Outcome {
  return goTo(state, nodes.has(state.at) ? state.at : "WM01", context);
}

export function reply(before: State | null, input: Input, context: Context): Outcome {
  const outcome = respond(before, input, context);
  const hello = input.type === "text" && helloFor(normal(input.text));
  const [opening, ...rest] = outcome.send;
  if (!hello || !opening) return outcome;
  const name = outcome.state.name ? ` يا ${outcome.state.name}` : "";
  return { ...outcome, send: [{ ...opening, text: `${hello}${name}.\n${opening.text}` }, ...rest] };
}

/** الكلام المكتوب بدل الضغط، بنفس مطابقة اسأل سويد. */
function answerTyped(state: State, text: string, context: Context): Outcome | undefined {
  const found = findAnswer(text);
  if (/^RW0[123]$/.test(found)) return goTo(state, "WM23", context);
  if (/^RW(06|07|15)$/.test(found)) return goTo(state, "WM22", context);
  if (found === "AQ77") return goTo(state, "WM21", context);
  if (!found.startsWith("AQ") || found === "AQ78") return undefined;
  const { title } = node("WM24").options[0]!;
  return { state: { ...state, vague: 0 }, send: [{ text: replyFor(found).text, buttons: [{ id: "WM24:0", title }] }] };
}

function respond(before: State | null, input: Input, context: Context): Outcome {
  const text = input.type === "text" ? input.text.trim().slice(0, 1000) : "";
  const words = normal(text);
  const first = !before || before.at === "" || before.at === "end" || before.stopped;
  const state: State = first ? { ...fresh(), name: before?.name } : { ...before };

  if (STOP.has(words)) return { state: { ...fresh(), at: "end", stopped: true }, send: [show("WM30")] };

  /* شخص ماسك المحادثة، فالمساعد ساكت والرسالة بتوصل للفريق. */
  if (state.at === "human") return { state, send: [], handover: "more" };

  if (input.type === "choice") {
    const [id = "", index = ""] = input.id.split(":");
    return choose(state, id, Number(index), context) ?? goTo(state, "WM24", context);
  }
  if (input.type === "media") {
    /* مكان السؤال بيفضل محفوظ، عشان نكمل منه. */
    return { state: { ...state, at: first ? "WM01" : state.at, typed: [...state.typed, "بعت ملف"] }, send: [show("WM26")] };
  }

  if (state.awaiting?.kind === "complaint")
    return { state: { ...state, at: "human", awaiting: undefined, typed: [...state.typed, text] }, send: [], handover: "complaint" };
  if (state.awaiting?.kind === "time")
    return { state: { ...state, at: "human", awaiting: undefined, typed: [...state.typed, text] }, send: [], handover: "callback" };
  if (state.awaiting?.kind === "other") {
    const id = state.awaiting.from as keyof typeof QUESTIONS;
    const index = node(id).options.findIndex(({ description }) => description?.startsWith("اكتبها"));
    const answers = { ...state.answers, [QUESTIONS[id]]: answerOf(id, index, text.slice(0, 60)) };
    return goTo({ ...state, answers }, node(id).options[index]!.goes_to, context);
  }

  const asked = /سألت على الموقع:\s*([\s\S]+)$/.exec(text)?.[1];
  if (asked) return { state: { ...state, at: "human", page: "اسأل سويد", typed: [...state.typed, asked] }, send: [], handover: "question" };
  if (COMPLAINT.test(words)) return goTo({ ...state, typed: [...state.typed, text] }, "WM22", context);
  if (PRICE.test(words)) return { ...goTo({ ...state, typed: [...state.typed, text] }, "WM23", context) };
  if (PERSON.test(words)) return goTo(state, "WM21", context);

  const same = nodes.get(state.at)?.options.findIndex(({ title }) => normal(title) === words) ?? -1;
  if (!first && same >= 0) return choose(state, state.at, same, context)!;
  if (!first && state.at === "WM17" && !state.name && helloFor(words)) return goTo(state, "WM17", context);
  if (!first && state.at === "WM17" && !state.name && words.length >= 2)
    return goTo({ ...state, name: text.slice(0, 80) }, "WM17", context);

  if (first) {
    const { start, page } = entry(text);
    const opened = goTo({ ...state, page }, start, context);
    return page || words.length < 20 ? opened : { ...opened, state: { ...opened.state, typed: [text] } };
  }
  const typed = [...state.typed, text].slice(-10);
  /* الرسالة دي طلبت منه يكتب محتاج إيه، فاللي كتبه بيوصل لشخص على طول. */
  if (state.at === "WM21" || state.at === "WM28") return goTo({ ...state, typed }, state.at === "WM21" ? "شخص" : "مهمة", context);
  const vague = state.vague + 1;
  return answerTyped({ ...state, typed }, text, context) ?? goTo({ ...state, vague, typed }, vague > 1 ? "WM25" : "WM24", context);
}

/** الكلام اللي كان مكتوب على الزرار اللي العميل ضغطه. */
export function optionTitle(state: State | null, choice: string) {
  const [id = "", index = ""] = choice.split(":");
  const slot = id === "WM14" ? state?.offered?.[Number(index)] : undefined;
  return slot?.title ?? nodes.get(id)?.options[Number(index)]?.title ?? "اختيار قديم";
}

/** تذكير واحد للي سكت ساعتين في نص الأسئلة. */
export const remindable = (state: State) => /^WM(0\d|1[0-7])$/.test(state.at) && !state.stopped;
export const reminder = (): Outgoing => show("WM29");

/** ملخص المحادثة للفريق بنفس ترتيب الملف المعتمد. السطر اللي مالوش إجابة بيتشال. */
export function summary(state: State, phone: string) {
  const { answers, slot } = state;
  const said = (key: QuestionKey) => answers[key]?.text ?? answers[key]?.shown;
  const result = slot
    ? `عزومة على الجلسة، ${slot.title} ${state.place ?? ""}`.trim()
    : state.contactWay && `مراجعة مدير المبيعات، ${state.contactWay}`;
  const lines: [string, string | undefined][] = [
    ["الاسم", state.name],
    /* علامة اتجاه مخفية عشان الزائد يفضل على شمال الرقم. */
    ["الرقم", `\u200e${phone}`],
    ["جاي من", state.page && (state.page === "اسأل سويد" ? state.page : `صفحة ${state.page}`)],
    ["محتاج", state.need],
    ["التفصيلة", state.detail],
    ["الميعاد المطلوب", state.deadline],
    ["المجال", said("sec")],
    ["المرحلة", said("stg")],
    ["الهدف", said("goal")],
    ["القرار", said("who")],
    ["النتيجة", result],
    ["كتب بنفسه", state.typed.join("، ") || undefined],
  ];
  return ["عميل جديد من واتساب", ...lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)].join("\n");
}

/** جسم الرسالة زي ما منصة واتساب الرسمية بتستقبله. */
export function payloadFor(to: string, { text, buttons, list, link }: Outgoing) {
  const base = { messaging_product: "whatsapp", recipient_type: "individual", to };
  if (buttons)
    return {
      ...base,
      type: "interactive",
      interactive: {
        type: "button",
        body: { text },
        action: { buttons: buttons.map((reply) => ({ type: "reply", reply })) },
      },
    };
  if (list)
    return {
      ...base,
      type: "interactive",
      interactive: { type: "list", body: { text }, action: { button: list.button, sections: [{ rows: list.rows }] } },
    };
  if (link)
    return {
      ...base,
      type: "interactive",
      interactive: {
        type: "cta_url",
        body: { text },
        action: { name: "cta_url", parameters: { display_text: link.title, url: link.url } },
      },
    };
  return { ...base, type: "text", text: { body: text, preview_url: false } };
}
