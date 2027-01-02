import { describe, expect, test } from "bun:test";
import { articleStats, broughtBy, rank, readRange, startsAt, summarise, type StatRow } from "./stats";

const row = (at: string, change: Partial<StatRow> = {}): StatRow => ({
  at: Date.parse(at),
  isTest: false,
  status: "new",
  form: "offer",
  page: "/offers",
  source: undefined,
  need: undefined,
  offer: undefined,
  qr: undefined,
  utmSource: undefined,
  utmCampaign: undefined,
  ...change,
});
const sum = (items: { count: number }[]) => items.reduce((total, { count }) => total + count, 0);

describe("الإحصائيات", () => {
  const now = Date.parse("2027-01-15T10:00:00Z");

  test("المدة: 90 يوم لو مفيش اختيار أو العنوان ملعوب فيه", () => {
    const usual = { period: "90", from: "2026-10-18", to: "2027-01-15" };
    expect(readRange({}, now)).toEqual(usual as never);
    expect(readRange({ period: "custom", from: "2027-02-31", to: "2027-03-01" }, now)).toEqual(usual as never);
    expect(readRange({ period: "custom", from: "2027-01-10", to: "2027-01-01" }, now)).toEqual(usual as never);
    expect(readRange({ period: "custom", from: "2027-01-01", to: "2027-01-10" }, now)).toMatchObject({ from: "2027-01-01", to: "2027-01-10" });
    expect(readRange({ period: "30" }, now).from).toBe("2026-12-17");
    expect(startsAt(readRange({ period: "all" }, now))).toBe(0);
  });

  test("التجربة واللي برة المدة ما بيتحسبوش، واليوم بتوقيت القاهرة", () => {
    const range = { from: "2027-01-01", to: "2027-01-10" };
    const stats = summarise(
      [
        row("2026-12-31T22:30:00Z"),
        row("2027-01-10T21:59:00Z"),
        row("2027-01-10T22:01:00Z"),
        row("2027-01-05T10:00:00Z", { isTest: true }),
        row("2026-12-25T10:00:00Z"),
        row("2026-12-26T10:00:00Z", { isTest: true }),
        row("2026-12-20T10:00:00Z"),
      ],
      range,
    );
    expect(stats).toMatchObject({ total: 2, before: 1, tests: 1 });
    for (const part of [stats.weeks, stats.months, stats.statuses, stats.forms, stats.pages]) expect(sum(part)).toBe(2);
  });

  test("الأسبوع بيبدأ السبت، والأعمدة آخر 12 بالكتير", () => {
    /* 9 يناير 2027 سبت. */
    const stats = summarise([row("2027-01-08T10:00:00Z"), row("2027-01-09T10:00:00Z")], { from: "2027-01-01", to: "2027-01-15" });
    expect(stats.weeks.map(({ count }) => count)).toEqual([0, 1, 1]);
    const long = summarise([row("2025-01-01T10:00:00Z"), row("2027-01-01T10:00:00Z")], { from: "", to: "2027-01-15" });
    expect([long.range.from, long.weeks.length, long.months.length, long.before]).toEqual(["2025-01-01", 12, 12, null]);
    expect(long.months.map(({ title }) => title).at(-1)).toContain("2027");
  });

  test("الصفحة اللي جابت الطلب، باسمها", () => {
    expect(broughtBy({ page: "/contact", source: "/services/branding" })).not.toContain("/");
    expect(broughtBy({ page: "/contact", source: "home-offers، باقة" })).toBe("الرئيسية");
    expect(broughtBy({ page: "/contact", source: "حاجة غريبة" })).toBe(broughtBy({ page: "/contact", source: undefined }));
    expect(broughtBy({ page: "/contact", source: "/services/test-service" }, [{ route: "/services/test-service", name: "خدمة تجربة" }])).toBe("خدمة تجربة");
    expect(broughtBy({ page: "/toString", source: undefined })).toBe("/toString");
  });

  test("أرقام المقالات بتتجمع على الأيام، واللي ما اتقراش بيظهر بصفر", () => {
    const day = (slug: string, change: object) => ({ slug, day: "2027-01-01", reads: 0, finished: 0, booking: 0, whatsapp: 0, requests: 0, ...change });
    const names = [
      { slug: "a", name: "أول" },
      { slug: "b", name: "تاني" },
      { slug: "c", name: "تالت" },
    ];
    const rows = [day("a", { reads: 2, finished: 1 }), day("b", { reads: 5, finished: 1, booking: 1 }), day("a", { reads: 1, requests: 2, whatsapp: 1 }), day("old", { reads: 1 })];
    expect(articleStats(rows, names)).toEqual([
      { slug: "b", name: "تاني", reads: 5, finished: 20, booking: 1, whatsapp: 0, requests: 0 },
      { slug: "a", name: "أول", reads: 3, finished: 33, booking: 0, whatsapp: 1, requests: 2 },
      { slug: "old", name: "old", reads: 1, finished: 0, booking: 0, whatsapp: 0, requests: 0 },
      { slug: "c", name: "تالت", reads: 0, finished: null, booking: 0, whatsapp: 0, requests: 0 },
    ]);
  });

  test("القايمة الطويلة بتتجمع من غير ما رقم يضيع", () => {
    const many = rank(Array.from({ length: 30 }, (_, i) => `صفحة ${i % 12}`));
    expect([many.length, sum(many), many.at(-1)!.label]).toEqual([9, 30, "4 غيرهم"]);
  });
});
