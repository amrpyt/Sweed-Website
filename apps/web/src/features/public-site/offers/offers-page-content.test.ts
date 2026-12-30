import { describe, expect, test } from "bun:test";
import { offersPageSource } from "@/content/public-site/offers-page";

describe("offers executive source", () => {
  test("keeps the three-question selector and integrated packages", () => {
    expect(offersPageSource.quiz.questions).toHaveLength(3);
    expect(offersPageSource.integratedPackages.map((item) => item.id)).toEqual([
      "direction",
      "path",
      "partnership",
    ]);
  });

  test("keeps all six service package groups", () => {
    // T14-5 القسم 4 جدول الباقات: أسماء الباقات المخترعة اتشالت ورجعت
    // لأسماء الخدمات الحقيقية من القسم 5، واللي اتجمع في اسم واحد بقى
    // كارت واحد. فعدد الكروت في كل مجموعة مابقاش تلاتة دايما.
    expect(offersPageSource.serviceGroups.map((group) => group.id)).toEqual([
      "consulting",
      "branding",
      "digital-marketing",
      "media",
      "advertising",
      "software-development",
    ]);
    expect(offersPageSource.serviceGroups.map((group) => group.packages.length)).toEqual([2, 1, 3, 2, 1, 1]);
    expect(offersPageSource.serviceGroups.every((group) => group.packages.length >= 1)).toBe(true);
  });

  test("does not publish unverified final prices or timed promotions", () => {
    expect(offersPageSource.integratedPackages.every((item) => item.priceLabel === "تسعير حسب نطاق المشروع")).toBe(true);
    expect("liveOffers" in offersPageSource).toBe(false);
  });
});
