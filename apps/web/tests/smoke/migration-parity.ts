import { expect, type Page } from "@playwright/test";

/**
 * T14-5 القسم 13: الملف ده كان بيساعد اختبارات الموقع القديم، واتعدل
 * على الجديد وما اتمسحش. بقى الفحص المشترك اللي كل صفحة زائر لازم
 * تعدي منه: قشرة واحدة، عنوان واحد، واتجاه من اليمين.
 */

export type VisitorPageExpectation = {
  readonly path: string;
  readonly h1: string;
};

export async function expectVisitorShell(page: Page, expectation: VisitorPageExpectation) {
  const { path, h1 } = expectation;

  await expect(page.getByTestId("sweed-standard-header"), path).toHaveCount(1);
  await expect(page.locator(".sweed-common-footer"), path).toHaveCount(1);
  await expect(page.locator("main"), path).toHaveCount(1);
  await expect(page.locator("h1"), path).toHaveCount(1);
  await expect(page.locator("h1"), path).toContainText(h1);
  await expect(page.locator("html"), path).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html"), path).toHaveAttribute("lang", "ar");
}
