import { describe, expect, test } from "bun:test";
import { wrongValue } from "./fields";
import { newServiceFields, servicesIn, unfinished, wrongSlug } from "./new-services";

const photo = `media/${"a".repeat(32)}-1040x860`;
const ready = {
  name: "خدمة تجربة",
  title: "عنوان",
  text: "وصف",
  image: photo,
  "parts.0.title": "أول حاجة",
  "parts.0.items": "بند\n\n  بند تاني ",
};
const one = (values: Record<string, string>) => servicesIn({ "services/test-service": values })[0]!;

describe("الخدمات الجديدة", () => {
  test("السكشن الفاضي ما بيظهرش، والمكتوب بيظهر بترتيبه", () => {
    const { sections, shown, route, parts, seo } = one(ready);
    expect({ shown, route, parts }).toEqual({ shown: true, route: "/services/test-service", parts: ["أول حاجة"] });
    expect(Object.entries(sections).flatMap(([name, section]) => (section ? [name] : []))).toEqual(["all", "end"]);
    expect(sections.all?.cards[0]).toMatchObject({ items: ["بند", "بند تاني"], image: { file: photo } });
    expect(seo).toEqual({ title: "خدمة تجربة، سويد", description: "وصف" });

    const full = one({
      ...ready,
      problems: "مشكلة",
      "band.text": "جملة",
      "band.image": photo,
      "works.1.image": photo,
      "steps.0.title": "خطوة",
      "questions.0.title": "سؤال؟",
      "questions.0.text": "إجابة",
      "seo.title": "عنوان جوجل",
    });
    expect(full.sections.steps?.items).toEqual([{ strong: "خطوة", text: "" }]);
    expect(full.sections.work?.figures).toHaveLength(1);
    expect(full.sections.work?.pending).toBeUndefined();
    expect(full.sections.faq?.entries).toHaveLength(1);
    expect(full.seo.title).toBe("عنوان جوجل، سويد");
    const team = one({ ...ready, "steps.0.title": "خطوة", "team.title": "فريق", "team.image": photo }).sections;
    expect([team.team?.steps.length, team.steps]).toEqual([1, undefined]);
  });

  test("الناقصة والمخفية ما بتظهرش للزوار", () => {
    expect(one({ ...ready, hidden: "1" }).shown).toBe(false);
    expect(one({ ...ready, image: "" }).shown).toBe(false);
    expect(Object.keys(unfinished({ name: "x" }, []))).toEqual(["title", "text", "image", "parts.0.title"]);
  });

  test("نص كلام ما يتنشرش: إجابة من غير سؤال، واسم متكرر في فورم الحجز", () => {
    expect(unfinished(ready, [])).toEqual({});
    expect(unfinished({ ...ready, "questions.2.text": "إجابة" }, [])).toEqual({ "questions.2.title": "اكتب السؤال" });
    expect(unfinished({ ...ready, "parts.3.items": "بند" }, [])).toHaveProperty(["parts.3.title"]);
    expect(unfinished({ ...ready, name: "برمجة" }, [])).toHaveProperty("name");
    expect(unfinished(ready, ["خدمة تجربة"])).toHaveProperty("name");
  });

  test("اللينك نضيف ومش بتاع صفحة موجودة", () => {
    expect(wrongSlug("crm-system")).toBeUndefined();
    for (const slug of ["CRM", "crm system", "-crm", "crm--x", "نظام", "branding", "development", "", "a".repeat(41)])
      expect(wrongSlug(slug), slug).toBeDefined();
  });

  test("كل خانة بتتحفظ فاضية، والطويل والعلامة الغلط بيترفضوا", () => {
    const at = (path: string) => newServiceFields.find((field) => field.path === path)!;
    for (const field of newServiceFields) expect(wrongValue(field, "")).toBeUndefined();
    expect(wrongValue(at("name"), "س".repeat(41))).toBeDefined();
    expect(wrongValue(at("name"), "سطر\nتاني")).toBeDefined();
    expect(wrongValue(at("problems"), "1\n2\n3\n4")).toBeUndefined();
    expect(wrongValue(at("problems"), "1\n2\n3\n4\n5")).toBeDefined();
    expect(wrongValue(at("icon"), "constructor")).toBeDefined();
    expect(wrongValue(at("image"), "https://x.test/a.png")).toBeDefined();
  });
});
