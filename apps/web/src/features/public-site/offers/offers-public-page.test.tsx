import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { brandPackages, brandPackagesComparison, monthlyPackages } from "@/content/catalog";
import { getFaqByGroup } from "@/content/faq";
import { offersBrand, offersFaq, offersForm, offersHero, offersMonthly } from "@/content/offers-page";
import { OffersPublicPage } from "./offers-public-page";

/** T14-5 القسم 8.6: الباقات، 5 أقسام بدل 13. */

const markup = renderToStaticMarkup(<OffersPublicPage />);

describe("offers page, section 8.6", () => {
  test("ships the five sections in the brief's order, no more", () => {
    const order = ["top", "brand", "monthly", "faq", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes every heading exactly as the brief does", () => {
    expect(offersHero.title).toBe("اختار اللي على قد مشروعك، مش الأكبر");
    expect(offersHero.lead).toBe(
      "نفس الفريق ونفس المستوى في الباقات كلها، والفرق في عدد الحاجات اللي هتستلمها",
    );
    expect(offersBrand.title).toBe("لو بتأسس أو بتجدد");
    expect(offersMonthly.title).toBe("لو محتاج شغل كل شهر");
    expect(offersForm.title).toBe("محتار بين اتنين؟");
    expect(offersForm.lead).toBe("قولنا مشروعك وصل لحد إيه، ونقولك الأصغر اللي يكفيك");
    for (const copy of [offersHero.title, offersHero.lead, offersBrand.title, offersMonthly.title]) {
      expect(markup).toContain(copy);
    }
  });

  test("shows the three founding packages and the comparison behind its button", () => {
    expect(brandPackages).toHaveLength(3);
    for (const entry of brandPackages) {
      expect(markup).toContain(entry.name);
      expect(markup).toContain(entry.promise);
    }
    expect(markup).toContain(offersBrand.compareAction);
    expect(markup).toContain('aria-expanded="false"');
    /* الجدول موجود في الصفحة ومتقفل، فالقارئ الصوتي والبحث بيوصلوله */
    for (const row of brandPackagesComparison.slice(0, 5)) {
      expect(markup).toContain(row.item);
    }
  });

  test("shows the three monthly tiers", () => {
    expect(monthlyPackages).toHaveLength(3);
    for (const entry of monthlyPackages) {
      expect(markup).toContain(entry.name);
      expect(markup).toContain(entry.excluded);
      expect(markup).toContain(entry.duration);
    }
  });

  test("asks the packages questions and offers the enterprise card", () => {
    const questions = getFaqByGroup("packages");
    expect(questions).toHaveLength(5);
    for (const entry of questions) expect(markup).toContain(entry.question);
    expect(markup).toContain(offersFaq.enterpriseLine);
    expect(markup).toContain(offersFaq.enterpriseAction);
    expect(markup).toContain('href="/enterprise"');
  });

  test("drops the old pricing funnel and everything the brief lists", () => {
    for (const gone of [
      "يبدأ من",
      "العرض ساري",
      "اعتراضات",
      "قيمة الجلسة",
      "العروض الحالية",
    ]) {
      expect(markup).not.toContain(gone);
    }
    for (const gone of [
      "features/public-site/offers/needs-selector-logic.ts",
      "features/public-site/offers/offers-executive-page.tsx",
      "content/public-site/offers-page.ts",
      "features/offer-funnel/offer-funnel-controller.tsx",
      "app/api/offer-funnel/route.ts",
    ]) {
      expect(existsSync(join(import.meta.dir, "../../../", gone))).toBe(false);
    }
  });
});
