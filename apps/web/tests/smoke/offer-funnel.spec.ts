import { expect, test } from "@playwright/test";

/**
 * T14-5 القسم 8.6 والقسم 13: الاختبار ده كان بيثبت نافذة العرض
 * المنبثقة وصفحة إدارتها، واتعدل على الوضع الجديد وما اتمسحش.
 * النافذة اتشالت من صفحات الزوار، وصفحة الإدارة بقت ورا قفل،
 * وصفحة الباقات هي اللي بتعرض العروض دلوقتي.
 */

test("no visitor page throws a popup in the visitor's face", async ({ page }) => {
  for (const path of ["/", "/offers", "/services"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    await expect(page.locator('[role="dialog"]:visible'), path).toHaveCount(0);
    const markup = await page.content();
    expect(markup, path).not.toContain("offer-funnel-popup");
  }
});

test("the admin page is closed, and says nothing about itself when closed", async ({ request }) => {
  for (const path of ["/admin/offer-funnel", "/admin/content"]) {
    const response = await request.get(path, { maxRedirects: 0 });
    /* 404 لما مفيش قفل متظبط، و401 لما فيه. الاتنين مش فتح. */
    expect([401, 404], path).toContain(response.status());
  }
});

test("the packages page carries the three brand packages and the three monthly levels", async ({ page }) => {
  await page.goto("/offers", { waitUntil: "networkidle" });

  await expect(page.locator("h1")).toContainText("اختار اللي على قد مشروعك");
  const cards = page.locator("main [data-sweed-event='view_package']");
  await expect(cards).toHaveCount(6);
});

test("the packages page has no price, discount, or percentage", async ({ page }) => {
  await page.goto("/offers", { waitUntil: "networkidle" });
  const text = (await page.locator("main").textContent()) ?? "";
  expect(text).not.toMatch(/\d[\d,.\s]*\s*(?:جنيه|EGP|ج\.?\s?م)/u);
  expect(text).not.toMatch(/\d+\s*%/u);
  expect(text).not.toContain("خصم");
});

test("the enterprise page is reachable from the packages page", async ({ page }) => {
  await page.goto("/offers", { waitUntil: "networkidle" });
  await expect(page.locator('main a[href="/enterprise"]').first()).toHaveCount(1);
});
