import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  enterpriseDeliverables,
  enterpriseFaq,
  enterpriseForm,
  enterpriseHero,
  enterpriseProblem,
  enterpriseProcess,
} from "@/content/enterprise-page";
import { getFaqByGroup } from "@/content/faq";
import { EnterprisePublicPage } from "./enterprise-public-page";

/** T14-5 القسم 8.12: الشركات الكبيرة، صفحة جديدة بـ 6 أقسام. */

const markup = renderToStaticMarkup(<EnterprisePublicPage />);

describe("enterprise page, section 8.12", () => {
  test("ships the six sections in the brief's order", () => {
    const order = ["top", "problem", "deliverables", "process", "faq", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the hero exactly as the brief does", () => {
    expect(enterpriseHero.eyebrow).toBe("للمطورين والمصانع والسلاسل");
    expect(enterpriseHero.title).toBe("كبرت، والشغل بقى أصعب من الأول؟");
    expect(enterpriseHero.lead).toBe("بنقعد معاك مع المؤسس، ونعملك عرض على قد حجم شغلك.");
    expect(enterpriseHero.action).toBe("اطلب جلسة مع المؤسس");
    expect(enterpriseHero.blockSurface).toBe("#ddd3ef");
    for (const copy of [enterpriseHero.eyebrow, enterpriseHero.title, enterpriseHero.lead]) {
      expect(markup).toContain(copy);
    }
  });

  test("lists the four complaints and the four steps", () => {
    expect(enterpriseProblem.points).toEqual([
      "كل فرع شغال بطريقة",
      "المبيعات معتمدة على شخصين",
      "شكل الشركة أقل من حجمها",
      "والأرقام بتوصلك متأخر",
    ]);
    for (const point of enterpriseProblem.points) expect(markup).toContain(point);
    expect(markup).toContain(`<mark>${enterpriseProblem.highlight}</mark>`);
    expect(enterpriseProcess.steps).toEqual([
      "جلسة مع المؤسس",
      "زيارة للمكان والفريق",
      "عرض مكتوب ومراحل",
      "شخص واحد مسؤول",
    ]);
    for (const step of enterpriseProcess.steps) expect(markup).toContain(step);
  });

  test("offers the three catalog items from section 5", () => {
    expect(markup).toContain(enterpriseDeliverables.title);
    for (const name of ["الشاملة", "تنظيم الشركة من جوه", "الدعاية واللوحات والمطبوعات"]) {
      expect(markup).toContain(name);
    }
  });

  test("asks the work questions and takes the optional branch count", () => {
    const questions = getFaqByGroup("work");
    expect(questions).toHaveLength(6);
    for (const entry of questions) expect(markup).toContain(entry.question);
    expect(markup).toContain(enterpriseFaq.title);
    expect(markup).toContain(enterpriseForm.branchesLabel);
    expect(markup).toContain('name="branches"');
    /* الزرار اللي في الجدول */
    expect([...markup.matchAll(/اطلب جلسة مع المؤسس/g)].length).toBeGreaterThanOrEqual(2);
  });
});
