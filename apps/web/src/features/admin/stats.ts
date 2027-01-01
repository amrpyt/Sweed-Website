import type { FunctionReturnType } from "convex/server";
import { seo } from "@content/seo";
import type { api } from "../../../convex/_generated/api";
import { forms, statuses } from "./labels";

export type StatRow = FunctionReturnType<typeof api.stats.rows>["page"][number];
export type Count = { label: string; count: number };
/** أول يوم وآخر يوم بتوقيت القاهرة، والاتنين داخلين. from فاضية يعني من أول طلب. */
export type Range = { from: string; to: string };

export const googleHome = "https://analytics.google.com/";
export const clarityHome = (project: string) => `https://clarity.microsoft.com/projects/view/${project}/dashboard`;

const DAY = 86_400_000;
const TOP = 8;
const COLUMNS = 12;

const cairo = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", dateStyle: "short" });
export const dayOf = (at: number) => cairo.format(at);
/* الحساب على الأيام نفسها، فتغيير التوقيت الصيفي ما بيأثرش. */
const shift = (day: string, days: number) => new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);
const length = ({ from, to }: Range) => (Date.parse(to) - Date.parse(from)) / DAY + 1;
/** الأسبوع بيبدأ السبت. */
const weekOf = (day: string) => shift(day, -((new Date(day).getUTCDay() + 1) % 7));

const names = (style: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { timeZone: "UTC", ...style });
  return (day: string) => format.format(Date.parse(day));
};
export const shortDay = names({ day: "numeric", month: "long" });
export const fullDay = names({ day: "numeric", month: "long", year: "numeric" });
const monthName = names({ month: "long" });
const monthYear = names({ month: "long", year: "numeric" });

export const periods = { "30": "آخر 30 يوم", "90": "آخر 90 يوم", "365": "آخر سنة", all: "كل المدة" } as const;
export type Period = keyof typeof periods | "custom";

const isDay = (value?: string): value is string =>
  Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && shift(value, 0) === value);

/** المدة من العنوان. أي حاجة مش مفهومة بترجع لآخر 90 يوم. */
export function readRange(params: { period?: string; from?: string; to?: string }, now: number): Range & { period: Period } {
  const today = dayOf(now);
  const { from, to } = params;
  if (params.period === "custom" && isDay(from) && isDay(to) && from <= to) return { period: "custom", from, to };
  if (params.period === "all") return { period: "all", from: "", to: today };
  const period = params.period === "30" || params.period === "365" ? params.period : "90";
  return { period, from: shift(today, 1 - Number(period)), to: today };
}

/** نفس عدد الأيام قبل المدة مباشرة، للمقارنة. */
export const rangeBefore = (range: Range): Range | null =>
  range.from ? { from: shift(range.from, -length(range)), to: shift(range.from, -1) } : null;

/** وقت البداية في القاعدة، بهامش يغطي فرق القاهرة. اليوم نفسه بيتراجع هنا. */
export const startsAt = (range: Range) => {
  const first = rangeBefore(range)?.from;
  return first ? Date.parse(first) - DAY : 0;
};

export type ReadRow = FunctionReturnType<typeof api.articles.rows>["page"][number];

/** أرقام كل مقال في المدة، الأكتر قراءة الأول. المقال اللي ما اتقراش بيظهر بصفر. */
export function articleStats(rows: ReadRow[], names: { slug: string; name: string }[]) {
  const known = new Map(names.map(({ slug, name }) => [slug, name]));
  const slugs = [...new Set([...known.keys(), ...rows.map(({ slug }) => slug)])];
  return slugs
    .map((slug) => {
      const mine = rows.filter((row) => row.slug === slug);
      const sum = (key: "reads" | "finished" | "booking" | "whatsapp" | "requests") =>
        mine.reduce((total, row) => total + row[key], 0);
      const reads = sum("reads");
      return {
        slug,
        name: known.get(slug) ?? slug,
        reads,
        finished: reads ? Math.round((Math.min(reads, sum("finished")) / reads) * 100) : null,
        booking: sum("booking"),
        whatsapp: sum("whatsapp"),
        requests: sum("requests"),
      };
    })
    .sort((a, b) => b.reads - a.reads || b.requests - a.requests);
}
export type ArticleStat = ReturnType<typeof articleStats>[number];

/** أسماء الخدمات والمقالات المضافة من اللوحة بلينكاتها. */
export type Added = { route: string; name: string }[];

const pageName = (path: string, added: Added) =>
  path === "/"
    ? "الرئيسية"
    : path === "/whatsapp"
      ? "محادثة واتساب"
      : (Object.entries(seo).find(([key]) => key === path)?.[1].title.replace(/، سويد$/, "") ?? added.find(({ route }) => route === path)?.name ?? path);

/* الزراير اللي بتبعت اسمها مع الزائر لصفحة الحجز، وكل واحد في أنهي صفحة. */
const buttons: Record<string, string> = {
  "home-hero": "/",
  "home-compass": "/",
  "home-offers": "/",
  enterprise: "/enterprise",
  gallery: "/products",
};

/** الصفحة اللي جابت الطلب: اللي الزائر كان فيها قبل الفورم، ولو مفيش فصفحة الفورم نفسها. */
export function broughtBy({ page, source }: Pick<StatRow, "page" | "source">, added: Added = []) {
  const first = source?.split("، ")[0] ?? "";
  return pageName(first.startsWith("/") ? first : (buttons[first] ?? page), added);
}

/** الأكتر الأول، واللي بعد الثامن بيتجمع في سطر واحد. */
export function rank(values: (string | undefined)[]): Count[] {
  const counts = new Map<string, number>();
  for (const value of values) if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  const sorted = [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "ar"));
  if (sorted.length <= TOP + 1) return sorted;
  const rest = sorted.slice(TOP);
  return [...sorted.slice(0, TOP), { label: `${rest.length} غيرهم`, count: rest.reduce((sum, { count }) => sum + count, 0) }];
}

export type Column = Count & { title: string };

function weeks(days: string[], range: Range): Column[] {
  const columns: Column[] = [];
  for (let start = weekOf(range.to); columns.length < COLUMNS && shift(start, 6) >= range.from; start = shift(start, -7)) {
    const first = start < range.from ? range.from : start;
    const last = shift(start, 6) > range.to ? range.to : shift(start, 6);
    columns.unshift({
      label: shortDay(first),
      title: `من ${shortDay(first)} لحد ${shortDay(last)}`,
      count: days.filter((day) => day >= first && day <= last).length,
    });
  }
  return columns;
}

function months(days: string[], range: Range): Column[] {
  const columns: Column[] = [];
  for (let month = range.to.slice(0, 7); columns.length < COLUMNS && month >= range.from.slice(0, 7); month = shift(`${month}-01`, -1).slice(0, 7))
    columns.unshift({
      label: monthName(`${month}-01`),
      title: monthYear(`${month}-01`),
      count: days.filter((day) => day.startsWith(month)).length,
    });
  return columns;
}

/** كل أرقام الصفحة والملف من مكان واحد. طلبات التجربة بتتعد لوحدها وما بتدخلش في أي رقم. */
export function summarise(rows: StatRow[], asked: Range, added: Added = []) {
  const dated = rows.map((row) => ({ ...row, day: dayOf(row.at) }));
  const inside = (range: Range) => dated.filter(({ day }) => day >= range.from && day <= range.to);
  const real = inside(asked).filter((row) => !row.isTest);
  const days = real.map(({ day }) => day);
  const range = asked.from ? asked : { ...asked, from: days.reduce((first, day) => (day < first ? day : first), asked.to) };
  const before = rangeBefore(asked);
  return {
    range,
    total: real.length,
    before: before && inside(before).filter((row) => !row.isTest).length,
    tests: inside(asked).length - real.length,
    weeks: weeks(days, range),
    months: months(days, range),
    statuses: Object.entries(statuses).map(([key, label]) => ({ label, count: real.filter((row) => row.status === key).length })),
    forms: rank(real.map((row) => forms[row.form])),
    pages: rank(real.map((row) => broughtBy(row, added))),
    needs: rank(real.map((row) => row.need)),
    offers: rank(real.map((row) => row.offer)),
    sources: rank(real.map((row) => row.utmSource)),
    campaigns: rank(real.map((row) => row.utmCampaign)),
    codes: rank(real.map((row) => row.qr)),
    /** من غير إعلان ولا كود. */
    unmarked: real.filter((row) => !row.utmSource && !row.utmCampaign && !row.qr).length,
  };
}

export type Stats = ReturnType<typeof summarise>;
