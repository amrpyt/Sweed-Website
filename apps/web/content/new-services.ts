import type {
  Band,
  End,
  Faq,
  Parts,
  Team,
  Title,
  Work,
} from "@/features/site/pages/service/types";
import bookingFields from "./booking-fields.json";
import { currentEdits, type AllEdits } from "./editable";
import type { Ask, Field } from "./fields";
import { newServiceText as text } from "./pages/new-service";
import { seo } from "./seo";

/*
 * الخدمات اللي بتتضاف من زرار خدمة جديدة. الخدمة كلها متخزنة في القاعدة بنفس طريقة تعديل
 * المحتوى، فالمسودة والنشر والنسخ شغالين عليها زي أي صفحة. السكشن الفاضي ما بيظهرش.
 */
const PREFIX = "services/";
const PARTS = 6;
const WORKS = 4;
const STEPS = 4;
const QUESTIONS = 6;

export const serviceKey = (slug: string) => PREFIX + slug;
export const slugOf = (key: string) =>
  /^services\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(key)?.[1];

/** لينكات صفحات الخدمات الأصلية، ومعاها اللينك القديم للبرمجة. */
const taken = new Set([
  "development",
  ...Object.keys(seo).flatMap((route) => slugOf(route.slice(1)) ?? []),
]);

export function wrongSlug(slug: string): string | undefined {
  if (!slugOf(serviceKey(slug)) || slug.length > 40)
    return "اللينك حروف إنجليزي صغيرة وأرقام وشرطة بين الكلام، زي crm-system";
  return taken.has(slug) ? "اللينك ده بتاع صفحة موجودة" : undefined;
}

const icons = {
  briefcase: "شنطة شغل",
  gear: "ترس",
  growth: "سهم طالع",
  rocket: "صاروخ",
  megaphone: "ميكروفون إعلان",
  camera: "كاميرا",
  billboard: "لوحة",
  eye: "عين",
  team: "فريق",
  report: "تقرير",
  plan: "خطة",
  checklist: "قايمة",
  idea: "فكرة",
  target: "هدف",
  chat: "محادثة",
  calendar: "تقويم",
  clock: "ساعة",
  shield: "درع",
  key: "مفتاح",
  coins: "فلوس",
  map: "خريطة",
  factory: "مصنع",
};

const field = (
  path: string,
  section: string,
  label: string,
  ask: Omit<Ask, "section" | "label"> = {},
): Field => ({
  path,
  type: ask.slot ? "image" : ask.choices ? "choice" : "text",
  original: ask.choices ? Object.keys(ask.choices)[0]! : "",
  ask: { section, label, ...ask },
});
const rows = (count: number, of: (at: string, number: number) => Field[]) =>
  Array.from({ length: count }, (_, i) => of(`${i}`, i + 1)).flat();

const MAIN = "الأساسي";
const INSIDE = "الخدمات اللي جواها";
const PROBLEMS = "المشاكل اللي بتحلها";
const BAND = "جملة على صورة";
const WORK = "صور من الشغل";
const TEAM = "بنشتغل إزاي";
const FAQ = "الأسئلة";
const END = "آخر الصفحة";
const GOOGLE = "جوجل";
const PLAIN = "لو سبته فاضي هيتكتب الكلام الثابت";

/** كل خانات الخدمة الجديدة بالترتيب اللي بتظهر بيه في اللوحة. */
export const newServiceFields: Field[] = [
  field("name", MAIN, "اسم الخدمة", {
    most: 40,
    needed: true,
    note: "بيظهر في القوايم وفي فورم الحجز، والطلب بيتسجل بيه",
  }),
  field("title", MAIN, "العنوان الكبير", { most: 60, needed: true }),
  field("highlight", MAIN, "الجزء الملون من العنوان", { most: 40 }),
  field("text", MAIN, "الوصف", { most: 260, long: true, needed: true }),
  field("image", MAIN, "الصورة الأساسية", {
    slot: "service-consulting-01",
    needed: true,
  }),
  field("icon", MAIN, "العلامة اللي جنب الاسم", { choices: icons }),

  field("all.title", INSIDE, "عنوان الجزء", { most: 50, note: PLAIN }),
  field("all.highlight", INSIDE, "الجزء الملون من العنوان", { most: 40 }),
  field("all.text", INSIDE, "سطر تحت العنوان", { most: 160 }),
  ...rows(PARTS, (i, number) => [
    field(`parts.${i}.title`, INSIDE, `الخدمة رقم ${number}`, {
      most: 40,
      needed: number === 1,
    }),
    field(`parts.${i}.items`, INSIDE, `هيستلم إيه في الخدمة رقم ${number}`, {
      most: 400,
      lines: 8,
      note: "كل حاجة في سطر",
    }),
    field(`parts.${i}.image`, INSIDE, `صورة الخدمة رقم ${number}`, {
      slot: "service-consulting-03",
      note: "لو سبتها فاضية هتظهر الصورة الأساسية",
    }),
  ]),

  field("problems", PROBLEMS, "اللي العميل بيقوله", {
    most: 240,
    lines: 4,
    note: "كل جملة في سطر، وبتظهر في أول الصفحة",
  }),

  field("band.text", BAND, "الجملة", { most: 70 }),
  field("band.image", BAND, "الصورة", { slot: "home-09" }),

  field("work.title", WORK, "عنوان الجزء", { most: 50, note: PLAIN }),
  field("work.highlight", WORK, "الجزء الملون من العنوان", { most: 40 }),
  ...rows(WORKS, (i, number) => [
    field(`works.${i}.image`, WORK, `الصورة رقم ${number}`, {
      slot: "portfolio-34",
      note: "شغل حقيقي معاك موافقة على عرضه",
    }),
    field(`works.${i}.caption`, WORK, `اسم الصورة رقم ${number}`, { most: 40 }),
  ]),

  field("team.title", TEAM, "عنوان الجزء", { most: 50 }),
  field("team.highlight", TEAM, "الجزء الملون من العنوان", { most: 40 }),
  field("team.text", TEAM, "الكلام", { most: 320, long: true }),
  field("team.image", TEAM, "الصورة", { slot: "home-12" }),
  field("team.caption", TEAM, "جملة على الصورة", { most: 60 }),
  ...rows(STEPS, (i, number) => [
    field(`steps.${i}.title`, TEAM, `الخطوة رقم ${number}`, { most: 30 }),
    field(`steps.${i}.text`, TEAM, `شرح الخطوة رقم ${number}`, { most: 90 }),
  ]),

  ...rows(QUESTIONS, (i, number) => [
    field(`questions.${i}.title`, FAQ, `السؤال رقم ${number}`, { most: 90 }),
    field(`questions.${i}.text`, FAQ, `إجابة السؤال رقم ${number}`, {
      most: 320,
      long: true,
    }),
  ]),

  field("end.title", END, "العنوان", { most: 50, note: PLAIN }),
  field("end.highlight", END, "الجزء الملون من العنوان", { most: 40 }),
  field("end.text", END, "الكلام", { most: 200, long: true, note: PLAIN }),
  field("end.image", END, "الصورة", {
    slot: "service-consulting-13",
    note: "لو سبتها فاضية هتظهر الصورة الأساسية",
  }),

  field("seo.title", GOOGLE, "العنوان في جوجل", {
    most: 60,
    note: "لو سبته فاضي هيتكتب اسم الخدمة",
  }),
  field("seo.description", GOOGLE, "الوصف في جوجل", {
    most: 170,
    long: true,
    note: "لو سبته فاضي هيتكتب وصف الخدمة",
  }),
];

type Read = (path: string) => string;
const reader =
  (values: Record<string, unknown>): Read =>
  (path) =>
    String(values[path] ?? "");
const linesOf = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
const picture = (file: string) => ({ file, alt: "" });

/** كل سطرين ناقص منهم التاني: لو الأول مكتوب لازم التاني. */
const pairs: [path: string, needs: string, reason: string][] = [
  ...Array.from({ length: PARTS }, (_, i): [string, string, string][] => [
    [`parts.${i}.items`, `parts.${i}.title`, "اكتب اسم الخدمة دي"],
    [`parts.${i}.image`, `parts.${i}.title`, "اكتب اسم الخدمة دي"],
  ]).flat(),
  ...Array.from({ length: WORKS }, (_, i): [string, string, string] => [
    `works.${i}.caption`,
    `works.${i}.image`,
    "ارفع الصورة",
  ]),
  ...Array.from({ length: STEPS }, (_, i): [string, string, string] => [
    `steps.${i}.text`,
    `steps.${i}.title`,
    "اكتب اسم الخطوة",
  ]),
  ...Array.from({ length: QUESTIONS }, (_, i): [string, string, string][] => [
    [`questions.${i}.title`, `questions.${i}.text`, "اكتب الإجابة"],
    [`questions.${i}.text`, `questions.${i}.title`, "اكتب السؤال"],
  ]).flat(),
  ["band.text", "band.image", "ارفع صورة للجملة"],
  ["band.image", "band.text", "اكتب الجملة اللي على الصورة"],
  ["team.title", "team.image", "ارفع صورة للجزء ده"],
  ...["team.highlight", "team.text", "team.image", "team.caption"].map(
    (path): [string, string, string] => [
      path,
      "team.title",
      "اكتب عنوان الجزء ده",
    ],
  ),
];

const original = bookingFields
  .find(({ key }) => key === "need")!
  .options!.map((option) => (option as { shown: string }).shown);

/** اللي ناقص قبل النشر، كل خانة وسببها. others أسماء باقي الخدمات الجديدة. */
export function unfinished(
  values: Record<string, unknown>,
  others: string[],
): Record<string, string> {
  const read = reader(values);
  const wrong: Record<string, string> = {};
  for (const { path, type, ask } of newServiceFields)
    if (ask?.needed && !read(path))
      wrong[path] = type === "image" ? "ارفع الصورة" : "لازم تتكتب قبل النشر";
  for (const [path, needs, reason] of pairs)
    if (read(path) && !read(needs)) wrong[needs] ??= reason;
  if ([...original, ...others].includes(read("name")))
    wrong.name = "الاسم ده موجود في فورم الحجز. غيره عشان الطلبات ما تتلخبطش";
  return wrong;
}

export type NewService = {
  slug: string;
  route: string;
  name: string;
  /** مكتملة ومش مخفية، فبتظهر للزوار. */
  shown: boolean;
  icon: string;
  title: readonly [string, string];
  text: string;
  image: string;
  parts: string[];
  problems: string[];
  seo: { title: string; description: string };
  sections: {
    all?: Parts;
    band?: Band;
    work?: Work;
    team?: Team;
    steps?: Title & { items: { strong: string; text: string }[] };
    faq?: Faq;
    end: End;
  };
};

function build(slug: string, values: Record<string, unknown>): NewService {
  const read = reader(values);
  const list = <T>(count: number, of: (i: number) => T | undefined) =>
    Array.from({ length: count }, (_, i) => of(i)).filter(
      (item): item is T => item !== undefined,
    );
  /* المعاينة بتفتح قبل ما الصورة تترفع. النشر من غير صورة مش ممكن. */
  const image = read("image") || "service-consulting-01";
  const icon = read("icon") || "briefcase";
  const name = read("name");
  const titled = (at: string, plain: { title: string; highlight: string }) =>
    read(`${at}.title`)
      ? { title: read(`${at}.title`), highlight: read(`${at}.highlight`) }
      : { title: plain.title, highlight: plain.highlight };

  const cards = list(PARTS, (i) =>
    read(`parts.${i}.title`)
      ? {
          icon,
          image: picture(read(`parts.${i}.image`) || image),
          title: read(`parts.${i}.title`),
          items: linesOf(read(`parts.${i}.items`)),
        }
      : undefined,
  );
  const figures = list(WORKS, (i) =>
    read(`works.${i}.image`)
      ? {
          image: picture(read(`works.${i}.image`)),
          caption: read(`works.${i}.caption`),
        }
      : undefined,
  );
  const steps = list(STEPS, (i) =>
    read(`steps.${i}.title`)
      ? { strong: read(`steps.${i}.title`), text: read(`steps.${i}.text`) }
      : undefined,
  );
  const entries = list(QUESTIONS, (i) =>
    read(`questions.${i}.title`) && read(`questions.${i}.text`)
      ? {
          summary: read(`questions.${i}.title`),
          text: read(`questions.${i}.text`),
        }
      : undefined,
  );
  const withTeam = read("team.title") && read("team.image");

  return {
    slug,
    route: `/services/${slug}`,
    name,
    shown: !read("hidden") && !Object.keys(unfinished(values, [])).length,
    icon,
    title: [read("title"), read("highlight")],
    text: read("text"),
    image,
    parts: cards.map(({ title }) => title),
    problems: linesOf(read("problems")),
    seo: {
      title: `${read("seo.title") || name}، سويد`,
      description: read("seo.description") || read("text"),
    },
    sections: {
      all: cards.length
        ? {
            label: text.all.label,
            ...titled("all", { title: text.all.title, highlight: name }),
            text: read("all.text") || undefined,
            cards,
          }
        : undefined,
      band:
        read("band.text") && read("band.image")
          ? {
              ariaLabel: text.band,
              image: picture(read("band.image")),
              strong: read("band.text"),
            }
          : undefined,
      work: figures.length
        ? {
            label: text.work.label,
            ...titled("work", text.work),
            figures,
            more: text.work.more,
          }
        : undefined,
      team: withTeam
        ? {
            image: picture(read("team.image")),
            caption: read("team.caption"),
            title: read("team.title"),
            highlight: read("team.highlight"),
            text: read("team.text"),
            items: [],
            steps,
            label: "",
            tools: [],
          }
        : undefined,
      steps:
        !withTeam && steps.length
          ? {
              label: text.steps.label,
              title: text.steps.title,
              highlight: text.steps.highlight,
              items: steps,
            }
          : undefined,
      faq: entries.length
        ? {
            label: text.faq.label,
            title: text.faq.title,
            highlight: text.faq.highlight,
            entries,
          }
        : undefined,
      end: {
        image: picture(read("end.image") || image),
        ...titled("end", text.end),
        text: read("end.text") || text.end.text,
        links: [
          { href: bookingLink(slug), label: text.book },
          { href: text.whatsapp.href, label: text.whatsapp.label },
        ],
        next: {
          href: "/services",
          icon: "briefcase",
          small: text.end.small,
          strong: text.end.strong,
        },
      },
    },
  };
}

/** فورم الحجز بيفتح والخدمة دي متعلم عليها. */
export const bookingLink = (slug: string) => `/contact?service=${slug}`;

/** كل الخدمات الجديدة بترتيب إضافتها، ومعاها المخفية والناقصة. */
export const servicesIn = (edits: AllEdits): NewService[] =>
  Object.entries(edits).flatMap(([key, values]) => {
    const slug = slugOf(key);
    return slug ? [build(slug, values)] : [];
  });

/** اللي الزوار بيشوفوه دلوقتي. بتتنده بعد loadContent. */
export const newServices = () =>
  servicesIn(currentEdits()).filter(({ shown }) => shown);
export const findNewService = (slug: string) =>
  servicesIn(currentEdits()).find((service) => service.slug === slug);
