import { describe, expect, test } from "bun:test";
import { homepageContent } from "@/content/homepage";

describe("homepage content", () => {
  test("keeps the approved homepage narrative populated", () => {
    expect(homepageContent.hero.title).toBe("نصنع العلامات التي تقود المستقبل");
    // T14-5 §7: الكلام المسموح على الزراير.
    expect(homepageContent.hero.actions.map((action) => action.label)).toEqual(["احجز جلسة التشخيص", "شوف الشغل"]);
    expect(homepageContent.problems).toHaveLength(6);
    // أربع نقط، مش تلاتة. الاختبار كان متأخر عن المحتوى.
    expect(homepageContent.about.points).toHaveLength(4);
    expect(homepageContent.why).toHaveLength(6);
    expect(homepageContent.why.map((item) => item.title)).toContain("شراكة مش خدمة");
    expect(homepageContent.why.map((item) => item.title)).toContain("التزام بالمواعيد");
    expect(homepageContent.stats).toHaveLength(0);
    expect(homepageContent.faq).toHaveLength(5);
    expect(homepageContent.portfolio).toHaveLength(6);
    expect(homepageContent.articles).toHaveLength(6);
  });

  test("preserves problem-to-service mappings", () => {
    expect(homepageContent.problems.map((problem) => problem.serviceKey)).toEqual([
      "الاستشارات الإدارية",
      "التسويق الرقمي",
      "بناء البراند والهوية البصرية",
      "الاستشارات التسويقية",
      "الدعاية والإعلان",
      "المواقع والأنظمة والحلول الرقمية",
    ]);
  });

  // A7: مفيش نتيجة ولا رقم ولا كلمة تأكيد على أي مشروع، وكل الأسماء مؤقتة.
  test("presents no invented result or metric on any project", () => {
    const cards: readonly Record<string, unknown>[] = homepageContent.portfolio;

    expect(cards.every((item) => item.placeholder === true)).toBe(true);
    expect(cards.every((item) => item.result === undefined)).toBe(true);
    expect(cards.every((item) => item.verification === undefined)).toBe(true);
    expect(cards.every((item) => item.image === undefined)).toBe(true);
    expect(cards.every((item) => item.meta === undefined)).toBe(true);
  });

  test("keeps public links internal except WhatsApp contact CTA", () => {
    const allLinks = [
      ...homepageContent.hero.actions.map((action) => action.href),
      ...homepageContent.offers.map((item) => item.href),
      ...homepageContent.services.map((item) => item.href),
      ...homepageContent.portfolio.map((item) => item.href),
      ...homepageContent.articles.map((item) => item.href),
    ].filter(Boolean);

    expect(allLinks.every((href) => href?.startsWith("/"))).toBe(true);
    expect(homepageContent.contact.whatsappHref).toStartWith("https://wa.me/201068274662");
  });
});
