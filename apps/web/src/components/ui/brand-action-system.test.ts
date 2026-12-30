import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { decorateReferenceActionButtons } from "../../features/legacy-site/reference-html-normalizer";

function readSource(path: string) {
  return readFileSync(join(import.meta.dir, path), "utf8");
}

/** T14-5 §7 و B4: الزرار الواحد في الموقع كله. */
describe("نظام زرار سويد الموحد", () => {
  const css = readSource("brand-action-button.module.css");
  const component = readSource("brand-action-button.tsx");

  test("تلات أنواع بس: أساسي وثانوي ونص", () => {
    expect(component).toContain('export type BrandActionButtonVariant = "primary" | "secondary" | "text";');
    expect(component).not.toContain('"light"');
    expect(css).toContain("--color-action");
    expect(css).toContain("1.5px solid var(--color-line-strong)");
    expect(css).toContain("color: var(--color-action-hover)");
  });

  test("الأساسي بينك #e2185b بظل خفيف، مش بنفسجي", () => {
    const tokens = readSource("../../styles/tokens.css");

    expect(tokens).toContain("--sweed-action-pink: #e2185b;");
    expect(tokens).toContain("--color-action: var(--sweed-action-pink);");
    expect(tokens).toContain("--color-action-hover: #c9164f;");
    expect(css).toContain("box-shadow: 0 6px 16px rgb(226 24 91 / 22%)");
    expect(tokens).not.toContain("--action-primary-bg");
    expect(tokens).not.toContain("--action-primary-fill");
  });

  test("مفيش !important ولا حركة ملء ولا مربع أيقونة ولا أقل عرض", () => {
    expect(css).not.toContain("!important");
    expect(css).not.toContain("clip-path");
    expect(css).not.toContain(".fill");
    expect(css).not.toContain(".iconBox");
    expect(css).not.toContain("min-inline-size");
    expect(css).not.toContain("translateY(-2px)");
  });

  test("الارتفاع والحشو والعرض زي الجدول", () => {
    const tokens = readSource("../../styles/tokens.css");

    expect(tokens).toContain("--action-height: 48px;"); // موبايل
    expect(tokens).toContain("--action-height: 46px;"); // كمبيوتر
    expect(css).toContain("min-block-size: var(--action-height)");
    expect(css).toContain("padding-inline: var(--cds-spacing-06)"); // 24
    expect(css).toContain("min-block-size: 40px"); // الهيدر
    expect(css).toContain("inline-size: 100%"); // تحت 640
    expect(css).toContain("@media (min-width: 40rem)");
  });

  test("حالات الزرار الأربعة", () => {
    expect(css).toContain("background: var(--color-action-hover)"); // الماوس
    expect(css).toContain("opacity: 0.92"); // الضغط
    expect(css).toContain("transform: scale(0.98)"); // M11
    expect(css).toContain("outline: 3px solid var(--color-text)"); // الكيبورد
    expect(css).toContain("outline-offset: 2px");
    expect(css).toContain("opacity: 0.6"); // مقفول
    expect(css).toContain("cursor: not-allowed");
  });

  test("onDark جوه المكون، مش CSS في الصفحة", () => {
    expect(component).toContain("onDark");
    expect(css).toContain(".onDark.primary");
    expect(css).toContain(".onDark.secondary");
    expect(css).toContain(".onDark:focus-visible");
  });

  test("أيقونة واتساب بس، ومفيش سهم على كل زرار", () => {
    expect(component).toContain("BrandActionWhatsappIcon");
    expect(component).not.toContain("BrandActionArrowIcon");
  });

  test("مفيش حقن سهم وملء في زراير الـ HTML المرجعي", () => {
    const decorated = decorateReferenceActionButtons('<a class="btn btn-primary" href="#cta">ابدأ الآن</a>');

    expect(decorated).toBe('<a class="btn btn-primary" href="#cta">ابدأ الآن</a>');
    expect(decorated).not.toContain("sweed-action-fill");
    expect(decorated).not.toContain("sweed-action-icon");
  });

  test("الصفحات بتستخدم المكون، ومفيش تلوين زرار جوه ملف صفحة", () => {
    const header = readSource("../../features/legacy-site/legacy-header.tsx");
    const footer = readSource("../../features/legacy-site/legacy-footer.tsx");
    /* T14-5 القسم 8.1: سيكشن التواصل القديم اتشال، والرئيسية الجديدة
       آخرها الفورم الموحد بشكل L9. */
    const home = readSource("../../features/homepage/home-page.tsx");

    expect(header).toContain("getBrandActionButtonClassName");
    expect(footer).toContain("BrandActionButtonContent");
    // القسم 6: الفورم الموحد هو الوحيد في الصفحة، وزرار الإرسال جواه.
    expect(home).toContain("<LeadForm");
    expect(home).not.toContain("<form");
    expect(home).toContain("getBrandActionButtonClassName");
  });
});
