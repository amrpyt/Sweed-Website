import { articles as written } from "./articles/written";
import { blocksOf, unfinishedWritten } from "./articles/blocks";
import {
  topics,
  type Article,
  type Block,
  type Photo,
  type Topic,
} from "./articles/types";
import { currentEdits, type AllEdits } from "./editable";
import { asked, type Field } from "./fields";
import { services as servicesPage } from "./pages/services";

/*
 * المقالات اللي بتتضاف من زرار مقال جديد. متخزنة بنفس طريقة الخدمات الجديدة، فالمسودة
 * والمعاينة والنشر والنسخ شغالين عليها زي أي صفحة.
 */
const PREFIX = "articles/";
export const SECTIONS = 12;
/** متوسط كلمات الدقيقة في القراية. */
const WORDS = 200;

export const articleKey = (slug: string) => PREFIX + slug;
const taken = new Set(written.map(({ slug }) => slug));
/** لينك المقال الجديد من اسمه في القاعدة. مقالات الملفات مش منهم. */
export function newArticleSlug(key: string): string | undefined {
  const slug = /^articles\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(key)?.[1];
  return slug && !taken.has(slug) ? slug : undefined;
}

export function wrongArticleSlug(slug: string): string | undefined {
  if (taken.has(slug)) return "اللينك ده بتاع مقال موجود";
  return newArticleSlug(articleKey(slug)) && slug.length <= 60
    ? undefined
    : "اللينك حروف إنجليزي صغيرة وأرقام وشرطة بين الكلام، زي brand-name-mistakes";
}

/** خدمة كل موضوع، بتظهر بعد الخلاصة. اسمها وكلامها من صفحة خدماتنا. */
const services: Record<Topic, { icon: string; href: string }> = {
  consult: { icon: "growth", href: "/services/consulting" },
  brand: { icon: "rocket", href: "/services/branding" },
  ident: { icon: "eye", href: "/services/identity" },
  mkt: { icon: "megaphone", href: "/services/digital-marketing" },
  film: { icon: "camera", href: "/services/media" },
  ads: { icon: "billboard", href: "/services/advertising" },
  code: { icon: "gear", href: "/services/software-development" },
};

const MAIN = "الأساسي";
const END = "الخلاصة";
const GOOGLE = "جوجل";

/** كل خانات المقال الجديد بالترتيب اللي بتظهر بيه في اللوحة. */
export const newArticleFields: Field[] = [
  asked("title", MAIN, "العنوان", { most: 60, needed: true }),
  asked("highlight", MAIN, "الجزء الملون من العنوان", {
    most: 50,
    note: "بيكمل العنوان. لو سبته فاضي العنوان كله بيبقى بلون واحد",
  }),
  asked("text", MAIN, "سطر تحت العنوان", {
    most: 200,
    long: true,
    needed: true,
    note: "بيظهر في أول المقال وفي كارت المقال",
  }),
  asked("topic", MAIN, "الموضوع", {
    choices: topics,
    note: "بيحدد مكانه في صفحة المقالات، والخدمة اللي بتظهر في آخره",
  }),
  asked("image", MAIN, "الصورة", { slot: "home-17", needed: true }),
  asked("problem", MAIN, "المشكلة اللي بيحلها", {
    most: 60,
    note: "بتظهر في جزء حسب مشكلتك. لو سبتها فاضية المقال مش هيظهر في الجزء ده",
  }),
  asked(
    "date",
    MAIN,
    "تاريخ النشر",
    { note: "لو سبته فاضي هيتكتب يوم ما تنشر" },
    "date",
  ),
  ...Array.from({ length: SECTIONS }, (_, i) => {
    const section = `الجزء رقم ${i + 1}`;
    /* الجزء بيظهر في اللوحة لما اللي قبله يتكتب. */
    const after = i ? `sections.${i - 1}.title` : undefined;
    return [
      asked(`sections.${i}.title`, section, "عنوان الجزء", {
        most: 90,
        needed: i === 0,
        after,
      }),
      asked(`sections.${i}.summary`, section, "المختصر", {
        most: 500,
        long: true,
        needed: i === 0,
        after,
        note: "بيظهر على طول للي عايز يقرا بسرعة",
      }),
      asked(
        `sections.${i}.details`,
        section,
        "التفاصيل",
        {
          most: 20_000,
          slot: "home-17",
          after,
          note: "بتظهر لما الزائر يختار المقال كامل. ضيف فقرة أو نقط أو صورة، ورتبهم زي ما تحب",
        },
        "blocks",
      ),
      asked(`sections.${i}.image`, section, "صورة في آخر الجزء", {
        slot: "home-17",
        after,
      }),
    ];
  }).flat(),
  asked("conclusion", END, "الخلاصة", { most: 400, long: true, needed: true }),
  asked("seo.title", GOOGLE, "العنوان في جوجل", {
    most: 60,
    note: "لو سبته فاضي هيتكتب عنوان المقال",
  }),
  asked("seo.description", GOOGLE, "الوصف في جوجل", {
    most: 170,
    long: true,
    note: "لو سبته فاضي هيتكتب السطر اللي تحت العنوان",
  }),
];

const reader = (values: Record<string, unknown>) => (path: string) =>
  String(values[path] ?? "");

/** اللي ناقص قبل النشر، كل خانة وسببها. */
export function unfinishedArticle(
  values: Record<string, unknown>,
): Record<string, string> {
  const read = reader(values);
  const wrong: Record<string, string> = {};
  for (const { path, type, ask } of newArticleFields) {
    if (ask?.needed && !read(path))
      wrong[path] = type === "image" ? "ارفع الصورة" : "لازم تتكتب قبل النشر";
    const reason = type === "blocks" && unfinishedWritten(read(path));
    if (reason) wrong[path] = reason;
  }
  for (let i = 0; i < SECTIONS; i++) {
    const at = `sections.${i}`;
    if (
      !["title", "summary", "details", "image"].some((key) =>
        read(`${at}.${key}`),
      )
    )
      continue;
    if (!read(`${at}.title`)) wrong[`${at}.title`] ??= "اكتب عنوان الجزء ده";
    if (!read(`${at}.summary`))
      wrong[`${at}.summary`] ??= "اكتب مختصر الجزء ده";
  }
  return wrong;
}

const wordsIn = (value: unknown): number =>
  typeof value === "string"
    ? value.split(/\s+/).filter(Boolean).length
    : value && typeof value === "object"
      ? Object.values(value).reduce<number>(
          (sum, item) => sum + wordsIn(item),
          0,
        )
      : 0;
/* الصور واللينكات مش كلام بيتقري. */
const readable = (block: Block) =>
  "image" in block || "video" in block || "links" in block ? "" : block;
const minutesFor = (...parts: unknown[]) =>
  Math.max(1, Math.round(wordsIn(parts) / WORDS));
const timeText = (minutes: number) =>
  minutes === 1
    ? "دقيقة واحدة"
    : minutes === 2
      ? "دقيقتين"
      : `${minutes} ${minutes > 10 ? "دقيقة" : "دقايق"}`;

export type NewArticle = Article & {
  route: string;
  /** مكتمل ومش مخفي، فبيظهر للزوار. */
  shown: boolean;
  seo: { title: string; description: string };
};

/** يوم النهارده في القاهرة، للمسودة اللي لسه مالهاش تاريخ وللنشر. */
export const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    dateStyle: "short",
  }).format(Date.now());

function build(slug: string, values: Record<string, unknown>): NewArticle {
  const read = reader(values);
  const topic = (read("topic") || "consult") as Topic;
  const { icon, href } = services[topic];
  const card = servicesPage.list.cards.find((item) => item.href === href)!;
  /* المعاينة بتفتح قبل ما الصورة تترفع. النشر من غير صورة مش ممكن. */
  const image = (read("image") || "home-17") as Photo;
  const title = [read("title"), read("highlight")] as const;
  const name = title.filter(Boolean).join(" ");
  const sections = Array.from({ length: SECTIONS }, (_, i) => ({
    id: `part-${i + 1}`,
    title: read(`sections.${i}.title`),
    summary: read(`sections.${i}.summary`),
    details: blocksOf(read(`sections.${i}.details`)),
    image: (read(`sections.${i}.image`) || undefined) as Photo | undefined,
  })).filter(({ title }) => title);
  const short = minutesFor(
    sections.map(({ title, summary }) => [title, summary]),
    read("conclusion"),
  );
  const details = sections.flatMap((section) => section.details.map(readable));
  const whole = Math.max(
    short,
    minutesFor(
      details,
      sections.map(({ title, summary }) => [title, summary]),
      read("conclusion"),
    ),
  );
  return {
    slug,
    route: `/articles/${slug}`,
    shown: !read("hidden") && !Object.keys(unfinishedArticle(values)).length,
    title,
    text: read("text"),
    date: read("date") || today(),
    minutes: whole,
    readTime: timeText(whole),
    topics: [topic],
    problem: { text: read("problem"), icon },
    goals: [],
    images: { cover: image, card: image, next: image },
    conclusion: read("conclusion"),
    service: { icon, title: card.label, text: card.text, href },
    similar: [],
    interest: [],
    full: details.length
      ? { short: timeText(short), whole: timeText(whole) }
      : "short",
    sections,
    seo: {
      title: `${read("seo.title") || name}، سويد`,
      description: read("seo.description") || read("text"),
    },
  };
}

/** كل المقالات الجديدة، الأحدث الأول، ومعاها المخفية والناقصة. */
export const articlesIn = (edits: AllEdits): NewArticle[] =>
  Object.entries(edits)
    .flatMap(([key, values]) => {
      const slug = newArticleSlug(key);
      return slug ? [build(slug, values)] : [];
    })
    .sort((a, b) => b.date.localeCompare(a.date));

/** اللي الزوار بيشوفوه دلوقتي. بتتنده بعد loadContent. */
export const newArticles = () =>
  articlesIn(currentEdits()).filter(({ shown }) => shown);
export const findNewArticle = (slug: string) =>
  articlesIn(currentEdits()).find((article) => article.slug === slug);
