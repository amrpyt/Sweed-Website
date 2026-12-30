import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dir, "../../../..");

function read(relativePath: string) {
  return readFileSync(resolve(root, relativePath), "utf8");
}

describe("final v4 P0 public-site contract", () => {
  test("service detail uses real deliverables and the contact route", () => {
    /* T14-5 القسم 8.3: الصفحة اتبنت من أول. اللي بتستلمه بيتجاب من
       الكتالوج، وزرار الطلب بيروح /contact بكود الخدمة. */
    const source = read("src/features/public-site/pages/service-detail-public-page.tsx");

    expect(source).not.toContain("بنحدد اللي بتستلمه من الخطوة ومؤشرها قبل الانتقال للخطوة اللي بعدها");
    expect(source).not.toContain('href="/#contact"');
    expect(source).toContain("service.deliverables.map");
    expect(source).toContain("`/contact?service=${service.id}`");
  });

  test("AI advisor links to real pages and has Arabic launcher labelling", () => {
    const source = read("src/features/ai-advisor/ai-advisor-widget.tsx");

    expect(source).toContain('const knowledgeBaseHref = "/faq"');
    expect(source).toContain('const contactHref = "/contact"');
    expect(source).toContain('aria-label="افتح مساعد سويد الذكي"');
    expect(source).not.toContain("Open AI advisor");
  });

  test("honeypots expose no visitor-facing helper text", () => {
    const leadForm = read("src/features/lead-form/lead-form.tsx");

    expect(leadForm).not.toContain("اترك هذا الحقل فارغًا");
    expect(leadForm).toContain('<div aria-hidden="true" className={styles.honeypot}>');
  });

  test("the opened article's own title is the page heading", () => {
    /* القسم 8.8: صفحة المقال اتبنت من أول، والمسار اللي كان فوقها اتشال
       لأن جدول القسم فيه تلات أقسام بس. عنوان المقال بقى H1 الصفحة. */
    const source = read("src/features/public-site/articles/article-detail-page.tsx");
    expect(source).toContain("<h1>{article.title}</h1>");
    expect(existsSync(resolve(root, "src/features/public-site/pages/article-detail-public-page.tsx"))).toBe(false);
  });

  test("the homepage no longer ships the metrics section", () => {
    /* T14-5 القسم 8.1: "يتشال من القديم: قسم home-why-metrics-section.tsx".
       الأرقام اللي كانت فيه مكانش عليها إثبات. */
    expect(existsSync(resolve(root, "src/features/homepage/home-why-metrics-section.tsx"))).toBe(false);
  });
});
