import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function readSource(path: string) {
  return readFileSync(join(import.meta.dir, path), "utf8");
}

describe("homepage control consistency", () => {
  test("keeps the shared header CTA on the SWEED control geometry", () => {
    const header = readSource("../../features/legacy-site/legacy-header.tsx");
    const headerCss = readSource("../../features/legacy-site/legacy-header.module.css");
    const actionCss = readSource("../../components/ui/brand-action-button.module.css");

    expect(header).toContain("BrandActionButtonContent");
    expect(header).toContain("getBrandActionButtonClassName");
    expect(header).toContain('size: "nav"');
    // T14-5 §7 جدول الزراير: ارتفاع الهيدر 40، والوزن 700، والتوسيط بـ flex.
    expect(actionCss).toContain("font-weight: var(--font-weight-strong);");
    expect(actionCss).toContain(".nav {");
    expect(actionCss).toContain("min-block-size: 40px;");
    expect(actionCss).not.toContain("--brand-action-label-shift");
    expect(headerCss).not.toContain(".mobileCta {\n    display: flex;\n    min-height: 52px;");
  });


  /* T14-5 القسم 8.1: الرئيسية اتبنت من أول بمكونات القسم 7، فالأقسام القديمة
     اللي كانت بتتفحص هنا اتشالت. الفحص بقى على الصفحة الجديدة. */
  test("routes homepage CTA-style actions through the canonical shared button mechanism", () => {
    const source = readSource("home-page.tsx");
    expect(source).toContain("getBrandActionButtonClassName");
    expect(source).toContain("BrandActionButtonContent");
    /* القسم 6: زرار إرسال الطلب جوه الفورم الموحد. */
    expect(source).toContain("<LeadForm");
  });

  test("keeps the problem cards on the shared bento shape", () => {
    /* القسم 8.1 القسم 2: الكروت الستة بشكل L3، فالمقاسات من layouts وحده. */
    const source = readSource("home-page.tsx");
    expect(source).toContain("L3BentoGrid");
    expect(source).toContain("homeProblems.cards");
  });
});
