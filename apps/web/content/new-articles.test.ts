import { describe, expect, test } from "bun:test";
import { blocksOf, kinds, type Kind, type Written } from "./articles/blocks";
import { wrongValue } from "./fields";
import {
  articlesIn,
  newArticleFields,
  newArticleSlug,
  unfinishedArticle,
  wrongArticleSlug,
} from "./new-articles";

const photo = `media/${"a".repeat(32)}-900x600`;
const text = (...blocks: Written[]) => JSON.stringify(blocks);
const ready = {
  title: "عنوان",
  text: "سطر",
  topic: "mkt",
  image: photo,
  "sections.0.title": "جزء",
  "sections.0.summary": "مختصر",
  conclusion: "خلاصة",
  date: "2027-01-05",
};
const one = (values: Record<string, string>) =>
  articlesIn({ "articles/test-article": values })[0]!;
const details = newArticleFields.find(({ type }) => type === "blocks")!;

describe("المقالات الجديدة", () => {
  test("المقال من غير تفاصيل بيظهر قصير، وبالتفاصيل بيظهر مختصر وكامل", () => {
    expect(one(ready)).toMatchObject({
      shown: true,
      route: "/articles/test-article",
      date: "2027-01-05",
      full: "short",
      minutes: 1,
      service: { href: "/services/digital-marketing" },
      seo: { title: "عنوان، سويد", description: "سطر" },
    });
    const long = one({
      ...ready,
      "sections.0.details": text({
        kind: "p",
        text: "كلمة ".repeat(290).trim(),
      }),
    });
    expect(long).toMatchObject({
      minutes: 1,
      full: { short: "دقيقة واحدة", whole: "دقيقة واحدة" },
    });
    expect(
      one({
        ...ready,
        "sections.0.details": text(
          { kind: "p", text: "كلمة ".repeat(290) },
          { kind: "p", text: "كلمة ".repeat(290) },
        ),
      }).readTime,
    ).toBe("3 دقايق");
  });

  test("الأحدث الأول، والمخفي والناقص ما بيظهروش", () => {
    const list = articlesIn({
      "articles/old": ready,
      "articles/new": { ...ready, date: "2027-02-01" },
      "articles/ads-without-return": ready,
      "services/x": ready,
    });
    expect(list.map(({ slug }) => slug)).toEqual(["new", "old"]);
    expect(one({ ...ready, hidden: "1" }).shown).toBe(false);
    expect(one({ ...ready, image: "" }).shown).toBe(false);
  });

  test("الناقص قبل النشر بيتقال مكانه", () => {
    expect(unfinishedArticle(ready)).toEqual({});
    expect(Object.keys(unfinishedArticle({}))).toEqual([
      "title",
      "text",
      "image",
      "sections.0.title",
      "sections.0.summary",
      "conclusion",
    ]);
    expect(unfinishedArticle({ ...ready, "sections.2.image": photo })).toEqual({
      "sections.2.title": "اكتب عنوان الجزء ده",
      "sections.2.summary": "اكتب مختصر الجزء ده",
    });
    for (const block of [
      { kind: "p" },
      { kind: "note", text: "ملحوظة" },
      { kind: "table", text: "رأس بس | تاني" },
      { kind: "cases", text: "من غير شرح" },
      { kind: "links", title: "مصادر", text: "اسم | http://x.test" },
      { kind: "video", title: "فيديو", image: photo },
    ] as Written[]) {
      const values = { ...ready, "sections.0.details": text(block) };
      expect(unfinishedArticle(values), block.kind).toHaveProperty([
        "sections.0.details",
      ]);
      expect(blocksOf(text(block)), block.kind).toEqual([]);
    }
  });

  test("كل نوع بيتحول لشكله، والجدول المنسوخ من Excel بيتفهم", () => {
    expect(
      blocksOf(
        text(
          { kind: "p", text: "أول\n\nتاني" },
          { kind: "points", text: "أ\nب" },
          { kind: "table", text: "البند\tالسعر\nلوجو\t5\nموقع" },
          { kind: "links", title: "مصادر", text: "اسم | https://x.test/a" },
          { kind: "video", title: "فيديو", image: photo, video: "abcdefghijk" },
        ),
      ),
    ).toEqual([
      { p: "أول" },
      { p: "تاني" },
      { points: ["أ", "ب"] },
      {
        table: {
          head: ["البند", "السعر"],
          rows: [
            ["لوجو", "5"],
            ["موقع", ""],
          ],
        },
      },
      {
        links: {
          title: "مصادر",
          items: [{ label: "اسم", href: "https://x.test/a" }],
        },
      },
      {
        video: {
          image: photo as never,
          label: "فيديو",
          caption: "",
          id: "abcdefghijk",
        },
      },
    ]);
  });

  test("الناقص بيتحفظ مسودة، والشكل الغريب والطويل بيترفض", () => {
    for (const field of newArticleFields)
      expect(wrongValue(field, "")).toBeUndefined();
    for (const kind of Object.keys(kinds) as Kind[])
      expect(wrongValue(details, text({ kind }))).toBeUndefined();
    for (const value of [
      "مش json",
      "{}",
      `[{"kind":"constructor"}]`,
      `[{"kind":"p","href":"x"}]`,
      `[{"kind":"p","text":5}]`,
      text({ kind: "h3", text: "سطر\nتاني" }),
      text({ kind: "image", image: "https://x.test/a.png" }),
      text({ kind: "p", text: "س".repeat(1501) }),
      text(...Array.from({ length: 31 }, () => ({ kind: "p" }) as Written)),
    ])
      expect(wrongValue(details, value), value.slice(0, 40)).toBeDefined();
  });

  test("اللينك نضيف ومش بتاع مقال موجود", () => {
    expect(wrongArticleSlug("brand-name")).toBeUndefined();
    for (const slug of [
      "ads-without-return",
      "Brand",
      "a b",
      "مقال",
      "",
      "a".repeat(61),
    ])
      expect(wrongArticleSlug(slug), slug).toBeDefined();
    expect(newArticleSlug("articles/ads-without-return")).toBeUndefined();
  });
});
