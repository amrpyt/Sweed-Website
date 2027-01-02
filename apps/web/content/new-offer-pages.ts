import { company } from "./company";
import { currentEdits, type AllEdits, type Edits } from "./editable";
import { asked, type Field } from "./fields";
import { asas } from "./offer-pages/asas";
import { signs } from "./offer-pages/signs";

/*
 * صفحات الهبوط للإعلانات: قالب واحد ثابت، وكل عرض بياناته بس. المتخزن بنفس طريقة المقالات
 * والخدمات الجديدة، فالمسودة والمعاينة والنشر والنسخ والإخفاء شغالين عليها من غير جدول جديد.
 * الجزء اللي مالوش كلام ما بيظهرش في الصفحة.
 */
const PREFIX = "offer/";
export const offerPageKey = (slug: string) => PREFIX + slug;
export const offerPageSlug = (key: string) =>
  /^offer\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(key)?.[1];

export type OfferValues = Readonly<Record<string, string>>;
/** أول عرضين، كلامهم الأصلي في الملفات وبيتعدل من اللوحة زي أي صفحة. */
export const writtenOffers: Readonly<Record<string, OfferValues>> = {
  asas,
  signs,
};
const isWritten = (slug: string) => Object.hasOwn(writtenOffers, slug);
export const isWrittenOffer = (key: string) => {
  const slug = offerPageSlug(key);
  return slug !== undefined && isWritten(slug);
};

export function wrongOfferSlug(slug: string): string | undefined {
  if (isWritten(slug)) return "اللينك ده بتاع صفحة موجودة";
  return offerPageSlug(offerPageKey(slug)) && slug.length <= 40
    ? undefined
    : "اللينك حروف إنجليزي صغيرة وأرقام وشرطة بين الكلام، زي ramadan-offer";
}

/** أكبر عدد في كل قايمة. */
const MOST = {
  facts: 3,
  pains: 6,
  change: 5,
  samples: 8,
  files: 4,
  stages: 7,
  points: 6,
  works: 4,
  reviews: 4,
  list: 8,
  safe: 3,
  faq: 10,
  session: 6,
  steps: 3,
} as const;

const icons = {
  clock: "ساعة",
  idea: "فكرة",
  report: "تقرير",
  vision: "عين على هدف",
  eye: "عين",
  coins: "فلوس",
  chat: "محادثة",
  billboard: "لوحة",
  pin: "مكان على الخريطة",
  map: "خريطة",
  consultant: "استشاري",
  checklist: "قايمة",
  plan: "خطة",
  shield: "درع",
  gear: "ترس",
  key: "مفتاح",
  calendar: "تقويم",
  rocket: "صاروخ",
  growth: "سهم طالع",
  megaphone: "ميكروفون إعلان",
  camera: "كاميرا",
  team: "فريق",
  briefcase: "شنطة شغل",
  target: "هدف",
  hourglass: "ساعة رملية",
  star: "نجمة",
} as const;
export type OfferIcon = keyof typeof icons;

const places = {
  "50% 50%": "النص",
  "50% 20%": "فوق",
  "50% 80%": "تحت",
  "22% 50%": "الشمال",
  "78% 50%": "اليمين",
} as const;

const rows = (count: number, make: (i: number) => Field[]) =>
  Array.from({ length: count }, (_, i) => make(i)).flat();
/** القسم اللي بعد الأول بيظهر في اللوحة لما اللي قبله يتكتب. */
const after = (i: number, path: string) =>
  i ? { after: `${path}.${i - 1}.${first[path] ?? "title"}` } : {};
const first: Record<string, string> = {
  pains: "text",
  change: "before",
  samples: "name",
  works: "title",
  reviews: "text",
  faq: "question",
  session: "time",
};

const heading = (path: string, section: string, needed = false): Field[] => [
  asked(`${path}.title`, section, "أول العنوان", { most: 30, needed }),
  asked(`${path}.highlight`, section, "باقي العنوان، بلون البطيخي", {
    most: 30,
    note: "العنوان كله بيظهر في سطر واحد، فخليه قصير",
  }),
];
const lines = (path: string, section: string, label: string, count: number) =>
  asked(path, section, label, {
    lines: count,
    most: count * 90,
    note: "كل بند في سطر لوحده",
  });

const MAIN = "الأساسي وأول الشاشة";
const PAIN = "المشكلة";
const CHANGE = "قبل وبعد";
const SAMPLES = "هيستلم إيه";
const FILES = "القايمة اللي بتتفتح تحت العينات";
const STAGES = "الخطوات";
const TRUST = "ليه سويد";
const PRICE = "السعر";
const LIST = "اللي جوه السعر";
const TERMS = "الدفع واللي مش جوه السعر";
const FIT = "ليك ولا لأ";
const FAQ = "الأسئلة";
const SESSION = "الجلسة المجانية";
const FORM = "فورم الطلب";
const GOOGLE = "اللينك لما يتبعت";

const paper = "offer-page-card" as const;

/** كل خانات صفحة الهبوط بالترتيب اللي بتظهر بيه في اللوحة. */
export const offerPageFields: Field[] = [
  asked("name", MAIN, "اسم العرض", { most: 40, needed: true }),
  asked("code", MAIN, "كود العرض", {
    most: 12,
    needed: true,
    note: "بيتسجل مع كل طلب وفي رسالة الواتساب، عشان تعرف العميل جه من أنهي عرض",
  }),
  asked("icon", MAIN, "أيقونة العرض", { choices: icons }),
  asked("title", MAIN, "السطر الأول من العنوان", { most: 30, needed: true }),
  asked("highlight", MAIN, "السطر التاني، بلون البطيخي", { most: 30 }),
  asked("text", MAIN, "الكلام اللي تحت العنوان", {
    most: 200,
    long: true,
    needed: true,
  }),
  asked("image", MAIN, "صورة أول الشاشة", { slot: "home-12", needed: true }),
  asked("cta", MAIN, "كلام الزرار", { most: 24, needed: true }),
  asked("free", MAIN, "كلمة صغيرة جنب الزرار", {
    most: 12,
    note: "زي مجانية. لو فاضية مش هتظهر",
  }),
  ...rows(MOST.facts, (i) => [
    asked(`facts.${i}.icon`, MAIN, `أيقونة الميزة ${i + 1}`, {
      choices: icons,
    }),
    asked(`facts.${i}.text`, MAIN, `الميزة ${i + 1}`, { most: 18 }),
  ]),

  ...heading("pains", PAIN, true),
  asked("pains.lead", PAIN, "السطر اللي تحت العنوان", { most: 80 }),
  ...rows(MOST.pains, (i) => [
    asked(`pains.${i}.icon`, PAIN, `أيقونة ${i + 1}`, { choices: icons }),
    asked(`pains.${i}.text`, PAIN, `مشكلة ${i + 1}`, {
      most: 70,
      needed: i < 2,
      note: i
        ? undefined
        : "الزائر بيعلم على اللي حصل معاه، واللي يعلم عليه بيوصلك مع طلبه",
    }),
  ]),
  asked("cost.text", PAIN, "جملة التكلفة", { most: 110 }),
  lines("cost.items", PAIN, "اللي بيتدفع تاني", 8),

  ...heading("change", CHANGE),
  asked("change.before.title", CHANGE, "اسم الصورة الأولى", { most: 24 }),
  asked("change.before.image", CHANGE, "الصورة الأولى", { slot: "home-17" }),
  asked("change.after.title", CHANGE, "اسم الصورة التانية", { most: 24 }),
  asked("change.after.image", CHANGE, "الصورة التانية", { slot: "home-17" }),
  asked("change.mark", CHANGE, "سطر صغير تحت الصور", {
    most: 60,
    note: "لو الصورة مثال مش شغل حقيقي، لازم يتكتب هنا",
  }),
  ...rows(MOST.change, (i) => [
    asked(`change.${i}.before`, CHANGE, `قبل ${i + 1}`, { most: 60 }),
    asked(`change.${i}.after`, CHANGE, `بعد ${i + 1}`, { most: 60 }),
  ]),

  ...heading("samples", SAMPLES),
  asked("samples.lead", SAMPLES, "السطر اللي تحت العنوان", {
    most: 160,
    long: true,
    note: "لو الصور مثال على مشروع متخيل، لازم يتكتب هنا",
  }),
  ...rows(MOST.samples, (i) => {
    const section = `حاجة هيستلمها رقم ${i + 1}`;
    return [
      asked(`samples.${i}.name`, section, "اسمها", {
        most: 30,
        ...after(i, "samples"),
      }),
      asked(`samples.${i}.image`, section, "صورتها", { slot: paper }),
      asked(`samples.${i}.inside`, section, "جواها إيه", {
        most: 120,
        long: true,
      }),
      asked(`samples.${i}.use`, section, "هيعمل بيها إيه", {
        most: 120,
        long: true,
      }),
    ];
  }),
  asked("files.title", FILES, "اسم القايمة", { most: 40 }),
  ...rows(MOST.files, (i) => [
    asked(`files.${i}.title`, FILES, `مجموعة ${i + 1}`, { most: 30 }),
    lines(`files.${i}.items`, FILES, `بنود المجموعة ${i + 1}`, 10),
  ]),

  ...heading("stages", STAGES),
  asked("stages.lead", STAGES, "السطر اللي تحت العنوان", { most: 100 }),
  asked("stages.note", STAGES, "ملحوظة في الآخر", { most: 130, long: true }),
  ...rows(MOST.stages, (i) => {
    const section = `خطوة رقم ${i + 1}`;
    return [
      asked(`stages.${i}.title`, section, "اسمها", {
        most: 30,
        ...after(i, "stages"),
      }),
      asked(`stages.${i}.text`, section, "بيحصل إيه", {
        most: 160,
        long: true,
      }),
      asked(`stages.${i}.yours`, section, "مطلوب من العميل", { most: 50 }),
      asked(`stages.${i}.result`, section, "بيمسك في إيده إيه", { most: 70 }),
    ];
  }),

  ...heading("trust", TRUST),
  asked("trust.lead", TRUST, "السطر اللي تحت العنوان", {
    most: 200,
    long: true,
  }),
  asked("trust.image", TRUST, "الصورة", { slot: "about-03" }),
  asked("trust.place", TRUST, "الجزء المهم في الصورة", { choices: places }),
  asked("trust.name", TRUST, "اسم صاحب الصورة", { most: 30 }),
  asked("trust.role", TRUST, "وظيفته", { most: 30 }),
  asked("trust.say", TRUST, "الكلام اللي على الصورة", {
    most: 130,
    long: true,
  }),
  ...rows(MOST.points, (i) => [
    asked(`trust.${i}.icon`, TRUST, `أيقونة ${i + 1}`, { choices: icons }),
    asked(`trust.${i}.title`, TRUST, `سبب ${i + 1}`, { most: 40 }),
    asked(`trust.${i}.text`, TRUST, `توضيح السبب ${i + 1}`, { most: 80 }),
  ]),
  ...rows(MOST.works, (i) => {
    const section = `شغل حقيقي رقم ${i + 1}`;
    return [
      asked(`works.${i}.title`, section, "اسم الشغل", {
        most: 40,
        ...after(i, "works"),
        note: "شغل حقيقي بس، وبموافقة صاحبه",
      }),
      asked(`works.${i}.image`, section, "صورته", { slot: "home-17" }),
      asked(`works.${i}.result`, section, "نتيجته", { most: 120, long: true }),
      asked(
        `works.${i}.approval`,
        section,
        "موافقة صاحبه",
        { note: "من غير تاريخ موافقة مش هيظهر" },
        "approval",
      ),
    ];
  }),
  ...rows(MOST.reviews, (i) => {
    const section = `رأي عميل رقم ${i + 1}`;
    return [
      asked(`reviews.${i}.text`, section, "كلامه بالظبط", {
        most: 260,
        long: true,
        ...after(i, "reviews"),
        note: "كلام حقيقي بس، وبموافقة صاحبه",
      }),
      asked(`reviews.${i}.name`, section, "اسمه", { most: 40 }),
      asked(`reviews.${i}.role`, section, "شغله", { most: 40 }),
      asked(
        `reviews.${i}.approval`,
        section,
        "موافقته",
        { note: "من غير تاريخ موافقة مش هيظهر" },
        "approval",
      ),
    ];
  }),

  ...heading("price", PRICE, true),
  asked(
    "price.now",
    PRICE,
    "السعر بالجنيه",
    { note: "رقم بس. لو فاضي بيظهر الكلام اللي تحت مكانه" },
    "number",
  ),
  asked("price.ask", PRICE, "الكلام مكان السعر", {
    most: 24,
    note: "زي عرض سعر مكتوب. بيظهر لو مفيش رقم",
  }),
  asked("price.per", PRICE, "كلمة بعد الجنيه", {
    most: 16,
    note: "زي في الشهر",
  }),
  asked(
    "price.before",
    PRICE,
    "السعر قبل العرض",
    {
      note: "بيظهر مشطوب. اكتبه بس لو ده سعر بعنا بيه فعلا، وبيختفي لوحده بعد آخر يوم",
    },
    "number",
  ),
  asked("price.note", PRICE, "سطر تحت السعر", {
    most: 80,
    note: "زي من غير الضريبة",
  }),
  asked("price.under", PRICE, "سطر تحت الزرار", { most: 70 }),
  asked(
    "price.ends",
    PRICE,
    "آخر يوم في العرض",
    {
      note: "ميعاد حقيقي بس. العداد بيظهر من نفسه، وبعد اليوم ده الصفحة بتقول إن العرض خلص. لو فاضي مفيش عداد",
    },
    "date",
  ),
  asked("price.endsNote", PRICE, "الكلام قبل التاريخ", {
    most: 30,
    note: "زي العرض لحد",
  }),
  asked("list.title", LIST, "اسم القايمة", { most: 24 }),
  ...rows(MOST.list, (i) => [
    asked(`list.${i}.title`, LIST, `بند ${i + 1}`, {
      most: 50,
      needed: i === 0,
    }),
    asked(`list.${i}.text`, LIST, `بيفيده في إيه ${i + 1}`, { most: 70 }),
  ]),
  asked("pay.title", TERMS, "اسم قايمة الدفع", { most: 24 }),
  lines("pay.items", TERMS, "الدفع", 6),
  asked("out.title", TERMS, "اسم القايمة التانية", { most: 24 }),
  lines("out.items", TERMS, "اللي مش جوه السعر", 6),
  ...rows(MOST.safe, (i) => [
    asked(`safe.${i}.icon`, TERMS, `أيقونة ${i + 1}`, { choices: icons }),
    asked(`safe.${i}.text`, TERMS, `كلمة تطمن ${i + 1}`, { most: 18 }),
  ]),

  ...heading("fit", FIT),
  asked("fit.yes.title", FIT, "اسم القايمة الأولى", { most: 20 }),
  lines("fit.yes.items", FIT, "ليه يناسبه", 6),
  asked("fit.no.title", FIT, "اسم القايمة التانية", { most: 20 }),
  lines("fit.no.items", FIT, "امتى ما يناسبوش", 6),

  ...heading("faq", FAQ, true),
  ...rows(MOST.faq, (i) => {
    const section = `سؤال رقم ${i + 1}`;
    return [
      asked(`faq.${i}.question`, section, "السؤال", {
        most: 70,
        needed: i === 0,
        ...after(i, "faq"),
      }),
      asked(`faq.${i}.answer`, section, "الرد", {
        most: 340,
        long: true,
        needed: i === 0,
      }),
    ];
  }),

  ...heading("session", SESSION),
  asked("session.lead", SESSION, "السطر اللي تحت العنوان", { most: 120 }),
  asked("session.image", SESSION, "الصورة", { slot: paper }),
  asked("session.note", SESSION, "ملحوظة في الآخر", { most: 140, long: true }),
  ...rows(MOST.session, (i) => [
    asked(`session.${i}.time`, SESSION, `وقت ${i + 1}`, { most: 12 }),
    asked(`session.${i}.text`, SESSION, `بيحصل إيه ${i + 1}`, { most: 70 }),
  ]),

  ...heading("form", FORM, true),
  asked("form.text", FORM, "السطر اللي تحت العنوان", { most: 110 }),
  asked("form.question", FORM, "سؤال واحد", {
    most: 40,
    note: "اختياري على الزائر. لو فاضي الفورم اسم ورقم بس",
  }),
  lines("form.options", FORM, "إجاباته", 3),
  asked("form.send", FORM, "كلام زرار الإرسال", { most: 24, needed: true }),
  ...rows(MOST.steps, (i) => [
    asked(`form.${i}.icon`, FORM, `أيقونة ${i + 1}`, { choices: icons }),
    asked(`form.${i}.title`, FORM, `بعد الطلب ${i + 1}`, { most: 30 }),
    asked(`form.${i}.text`, FORM, `توضيح ${i + 1}`, { most: 50 }),
  ]),

  asked("seo.title", GOOGLE, "العنوان", {
    most: 60,
    note: "بيظهر لما حد يبعت اللينك. لو فاضي بيتكتب عنوان الصفحة. والصفحة مقفولة عن جوجل دايما",
  }),
  asked("seo.description", GOOGLE, "الوصف", { most: 170, long: true }),
];

/** نفس الخانات، والكلام الأصلي فيها كلام العرض المكتوب في الملف. */
export const fieldsOfOffer = (slug: string): Field[] =>
  isWritten(slug)
    ? offerPageFields.map((field) => ({
        ...field,
        original: writtenOffers[slug]![field.path] ?? field.original,
      }))
    : offerPageFields;

/** خانات بتتساب فاضية في النسخة: كل عرض ليه سعره وكوده وميعاده وآراء عملاه. */
const own = /^(name|code|price\.(now|before|ends)|works\.|reviews\.|seo\.)/;
/** بداية عرض جديد من عرض موجود. */
export const copyOfOffer = (
  values: OfferValues,
  name: string,
  code: string,
) => [
  { path: "name", value: name },
  { path: "code", value: code },
  ...offerPageFields.flatMap(({ path, original }) => {
    const value = values[path];
    return value && value !== original && !own.test(path)
      ? [{ path, value }]
      : [];
  }),
];
/** أول كود فاضي بعد اللي موجودين، زي LP-03. */
export const nextCode = (codes: string[]) => {
  const last = Math.max(
    0,
    ...codes.map((code) => Number(/^LP-(\d+)$/.exec(code)?.[1] ?? 0)),
  );
  return `LP-${String(last + 1).padStart(2, "0")}`;
};

/** آخر لحظة في اليوم بتوقيت القاهرة، صيفي أو شتوي. */
export function endOf(day: string): number {
  const utc = Date.parse(`${day}T23:59:59Z`);
  if (Number.isNaN(utc)) return 0;
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Cairo",
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    })
      .formatToParts(utc)
      .map(({ type, value }) => [type, Number(value)]),
  );
  const shown = Date.UTC(
    parts.year!,
    parts.month! - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return utc - (shown - utc);
}

const textIn = (values: Edits) => (path: string) => {
  const value = values[path];
  return typeof value === "string" || typeof value === "number"
    ? String(value === 0 ? "" : value)
    : "";
};

/** اللي ناقص أو غلط قبل النشر، كل خانة وسببها. القيم زي ما هي متسجلة في المسودة. */
export function unfinishedOffer(
  values: Edits,
  now = Date.now(),
): Record<string, string> {
  const read = textIn(values);
  const wrong: Record<string, string> = {};
  const missing = (path: string, why: string) => {
    if (!read(path)) wrong[path] ??= why;
  };
  for (const { path, type, ask } of offerPageFields)
    if (ask?.needed)
      missing(path, type === "image" ? "ارفع الصورة" : "لازم تتكتب قبل النشر");
  if (!read("price.now")) missing("price.ask", "اكتب السعر، أو كلام مكانه");

  /* لو صف اتكتب فيه حاجة، الباقي بتاعه لازم يكمل. */
  const whole: [string, number, Record<string, string>, string[]?][] = [
    ["change", MOST.change, { before: "اكتب قبل", after: "اكتب بعد" }],
    [
      "samples",
      MOST.samples,
      { name: "اكتب اسمها", image: "ارفع صورتها", inside: "اكتب جواها إيه" },
      ["use"],
    ],
    ["files", MOST.files, { title: "اكتب اسمها", items: "اكتب بنودها" }],
    [
      "stages",
      MOST.stages,
      { title: "اكتب اسم الخطوة", text: "اكتب بيحصل إيه" },
      ["yours", "result"],
    ],
    ["trust", MOST.points, { title: "اكتب السبب" }, ["text"]],
    [
      "works",
      MOST.works,
      {
        title: "اكتب اسم الشغل",
        image: "ارفع صورته",
        result: "اكتب نتيجته",
        approval: "مش هينشر من غير موافقة صاحبه وتاريخها",
      },
    ],
    [
      "reviews",
      MOST.reviews,
      {
        text: "اكتب كلامه",
        name: "اكتب اسمه",
        approval: "مش هينشر من غير موافقته وتاريخها",
      },
      ["role"],
    ],
    ["list", MOST.list, { title: "اكتب البند" }, ["text"]],
    ["faq", MOST.faq, { question: "اكتب السؤال", answer: "اكتب الرد" }],
    ["session", MOST.session, { time: "اكتب الوقت", text: "اكتب بيحصل إيه" }],
    ["form", MOST.steps, { title: "اكتب العنوان" }, ["text"]],
  ];
  for (const [path, count, needed, extra = []] of whole)
    for (let i = 0; i < count; i++) {
      const at = (key: string) => `${path}.${i}.${key}`;
      const has = (key: string) => Boolean(values[at(key)]);
      if (![...Object.keys(needed), ...extra].some(has)) continue;
      for (const [key, why] of Object.entries(needed))
        if (!has(key)) wrong[at(key)] ??= why;
    }
  /* جزء فيه بنود ومالوش عنوان، أو العكس. */
  for (const [path, item] of [
    ["change", "change.0.before"],
    ["samples", "samples.0.name"],
    ["stages", "stages.0.title"],
    ["fit", "fit.yes.items"],
    ["session", "session.0.time"],
  ] as const)
    if (read(item)) missing(`${path}.title`, "الجزء ده محتاج عنوان");
  if (read("change.0.before"))
    for (const side of ["before", "after"]) {
      missing(`change.${side}.image`, "ارفع الصورة");
      missing(`change.${side}.title`, "اكتب اسم الصورة");
    }
  if (read("session.0.time")) missing("session.image", "ارفع الصورة");
  if (read("trust.0.title") || read("trust.say")) {
    missing("trust.title", "الجزء ده محتاج عنوان");
    missing("trust.image", "ارفع الصورة");
  }
  if (read("fit.yes.items")) missing("fit.no.items", "اكتب امتى ما يناسبوش");
  if (read("form.options")) missing("form.question", "اكتب السؤال");

  const price = Number(read("price.now"));
  const before = Number(read("price.before"));
  if (before && before <= price)
    wrong["price.before"] = "لازم يبقى أكبر من السعر الحالي";
  if (before && !price) wrong["price.now"] = "اكتب السعر الحالي الأول";
  const ends = read("price.ends");
  if (ends && endOf(ends) < now) wrong["price.ends"] = "اليوم ده عدى";
  return wrong;
}

type Approval = { date: string; scope: string };
export type OfferPage = ReturnType<typeof build>;

const icon = (value: string) => (value || "clock") as OfferIcon;
const list = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

function build(slug: string, edits: Edits) {
  const values: Edits = { ...writtenOffers[slug], ...edits };
  const read = textIn(values);
  const number = (path: string) => Number(read(path)) || null;
  const pick = <T>(
    count: number,
    path: string,
    key: string,
    make: (i: number) => T,
  ) =>
    Array.from({ length: count }, (_, i) => i)
      .filter((i) => read(`${path}.${i}.${key}`))
      .map(make);
  const title = (path: string) =>
    [read(`${path}.title`), read(`${path}.highlight`)] as const;
  const approved = (path: string) =>
    Boolean((values[`${path}.approval`] as Approval | undefined)?.date);

  const now = number("price.now");
  const ends = read("price.ends");
  const end = ends ? endOf(ends) : null;
  const before = number("price.before");
  const hasFit = read("fit.yes.items") && read("fit.no.items");
  const hasSession = read("session.0.time") && read("session.image");
  const hasChange =
    read("change.0.before") &&
    read("change.before.image") &&
    read("change.after.image");
  const hasTrust = read("trust.image") && read("trust.0.title");
  const fullTitle = [read("title"), read("highlight")].filter(Boolean);

  return {
    slug,
    route: `/offer/${slug}`,
    /** مكتمل ومش مخفي، فبيظهر للزوار. */
    shown: !edits.hidden && !Object.keys(shownProblems(values)).length,
    name: read("name"),
    code: read("code"),
    icon: icon(read("icon")),
    title: [read("title"), read("highlight")] as const,
    text: read("text"),
    /* المعاينة بتفتح قبل ما الصورة تترفع. النشر من غير صورة مش ممكن. */
    image: read("image") || "home-12",
    cta: read("cta"),
    free: read("free"),
    facts: pick(MOST.facts, "facts", "text", (i) => ({
      icon: icon(read(`facts.${i}.icon`)),
      text: read(`facts.${i}.text`),
    })),
    pains: {
      title: title("pains"),
      lead: read("pains.lead"),
      items: pick(MOST.pains, "pains", "text", (i) => ({
        icon: icon(read(`pains.${i}.icon`)),
        text: read(`pains.${i}.text`),
      })),
      cost: read("cost.text")
        ? { text: read("cost.text"), items: list(read("cost.items")) }
        : null,
    },
    change: hasChange
      ? {
          title: title("change"),
          before: {
            title: read("change.before.title"),
            image: read("change.before.image"),
          },
          after: {
            title: read("change.after.title"),
            image: read("change.after.image"),
          },
          mark: read("change.mark"),
          rows: pick(MOST.change, "change", "before", (i) => ({
            before: read(`change.${i}.before`),
            after: read(`change.${i}.after`),
          })),
        }
      : null,
    samples: {
      title: title("samples"),
      lead: read("samples.lead"),
      items: pick(MOST.samples, "samples", "name", (i) => ({
        name: read(`samples.${i}.name`),
        image: read(`samples.${i}.image`),
        inside: read(`samples.${i}.inside`),
        use: read(`samples.${i}.use`),
      })).filter(({ image }) => image),
    },
    files: {
      title: read("files.title"),
      groups: pick(MOST.files, "files", "title", (i) => ({
        title: read(`files.${i}.title`),
        items: list(read(`files.${i}.items`)),
      })),
    },
    stages: {
      title: title("stages"),
      lead: read("stages.lead"),
      note: read("stages.note"),
      items: pick(MOST.stages, "stages", "title", (i) => ({
        title: read(`stages.${i}.title`),
        text: read(`stages.${i}.text`),
        yours: read(`stages.${i}.yours`),
        result: read(`stages.${i}.result`),
      })),
    },
    trust: hasTrust
      ? {
          title: title("trust"),
          lead: read("trust.lead"),
          image: read("trust.image"),
          place: read("trust.place") || "50% 50%",
          name: read("trust.name"),
          role: read("trust.role"),
          say: read("trust.say"),
          points: pick(MOST.points, "trust", "title", (i) => ({
            icon: icon(read(`trust.${i}.icon`)),
            title: read(`trust.${i}.title`),
            text: read(`trust.${i}.text`),
          })),
          /* من غير موافقة بتاريخ مفيش رأي ولا شغل بيظهر، حتى في المعاينة. */
          works: pick(MOST.works, "works", "title", (i) => ({
            title: read(`works.${i}.title`),
            image: read(`works.${i}.image`),
            result: read(`works.${i}.result`),
            approved: approved(`works.${i}`),
          })).filter(({ approved, image }) => approved && image),
          reviews: pick(MOST.reviews, "reviews", "text", (i) => ({
            text: read(`reviews.${i}.text`),
            name: read(`reviews.${i}.name`),
            role: read(`reviews.${i}.role`),
            approved: approved(`reviews.${i}`),
          })).filter(({ approved }) => approved),
        }
      : null,
    price: {
      title: title("price"),
      now,
      before: now && before && before > now ? before : null,
      per: read("price.per"),
      ask: read("price.ask"),
      note: read("price.note"),
      under: read("price.under"),
      ends,
      /** آخر لحظة في العرض. null يعني من غير ميعاد. */
      end,
      endsNote: read("price.endsNote") || "العرض لحد",
      listTitle: read("list.title"),
      list: pick(MOST.list, "list", "title", (i) => ({
        title: read(`list.${i}.title`),
        text: read(`list.${i}.text`),
      })),
      terms: (["pay", "out"] as const)
        .map((kind) => ({
          kind,
          title: read(`${kind}.title`),
          items: list(read(`${kind}.items`)),
        }))
        .filter(({ items }) => items.length),
      safe: pick(MOST.safe, "safe", "text", (i) => ({
        icon: icon(read(`safe.${i}.icon`)),
        text: read(`safe.${i}.text`),
      })),
    },
    fit: hasFit
      ? {
          title: title("fit"),
          yes: {
            title: read("fit.yes.title"),
            items: list(read("fit.yes.items")),
          },
          no: {
            title: read("fit.no.title"),
            items: list(read("fit.no.items")),
          },
        }
      : null,
    faq: {
      title: title("faq"),
      items: pick(MOST.faq, "faq", "question", (i) => ({
        question: read(`faq.${i}.question`),
        answer: read(`faq.${i}.answer`),
      })),
    },
    session: hasSession
      ? {
          title: title("session"),
          lead: read("session.lead"),
          image: read("session.image"),
          note: read("session.note"),
          rows: pick(MOST.session, "session", "time", (i) => ({
            time: read(`session.${i}.time`),
            text: read(`session.${i}.text`),
          })),
        }
      : null,
    form: {
      title: title("form"),
      text: read("form.text"),
      question: read("form.question"),
      options: list(read("form.options")),
      send: read("form.send"),
      steps: pick(MOST.steps, "form", "title", (i) => ({
        icon: icon(read(`form.${i}.icon`)),
        title: read(`form.${i}.title`),
        text: read(`form.${i}.text`),
      })),
    },
    seo: {
      title: read("seo.title") || fullTitle.join(" "),
      description: read("seo.description") || read("text"),
    },
  };
}

/* اليوم اللي عدى مش نقص في الصفحة المنشورة: الصفحة بتقول إن العرض خلص. */
const shownProblems = (values: Edits) => {
  const { "price.ends": ended, ...rest } = unfinishedOffer(values);
  void ended;
  return rest;
};

/** كل صفحات الهبوط ومعاها المخفية والناقصة: المكتوبة في الملفات الأول، وبعدها اللي اتضافت. */
export const offerPagesIn = (edits: AllEdits): OfferPage[] => [
  ...Object.keys(writtenOffers).map((slug) =>
    build(slug, edits[offerPageKey(slug)] ?? {}),
  ),
  ...Object.entries(edits).flatMap(([key, values]) => {
    const slug = offerPageSlug(key);
    return slug && !isWritten(slug) ? [build(slug, values)] : [];
  }),
];

/** العرض باللي منشور أو متعاين دلوقتي. بتتنده بعد loadContent. */
export const findOfferPage = (slug: string) =>
  offerPagesIn(currentEdits()).find((offer) => offer.slug === slug);

export const isOver = ({ price }: OfferPage, now = Date.now()) =>
  price.end !== null && price.end < now;

/** رسالة الواتساب من صفحة العرض، ومعاها اسمه وكوده. */
export const offerMessage = ({
  name,
  code,
}: Pick<OfferPage, "name" | "code">) =>
  `أهلا، شوفت عرض ${name} وعايز أعرف التفاصيل. كود العرض ${code}`;
export const offerWhatsapp = (offer: Pick<OfferPage, "name" | "code">) =>
  `${company.whatsappUrl}?text=${encodeURIComponent(offerMessage(offer))}`;
