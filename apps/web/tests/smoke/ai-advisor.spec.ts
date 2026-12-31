import { expect, test } from "@playwright/test";

/**
 * T14-5 A8 والقسم 13: المساعد الذكي مقفول عن الزوار. الاختبار ده كان
 * بيجرب المساعد نفسه، واتعدل على الوضع الجديد وما اتمسحش: بقى بيثبت
 * إنه مش موجود لا في الصفحات ولا في الشبكة.
 */

const advisorEndpoints = [
  "/api/ai/chat",
  "/api/ai/advisor",
  "/api/openai-compatible/v1/chat/completions",
];

test("the advisor endpoints answer 404 while the flag is off", async ({ request }) => {
  for (const path of advisorEndpoints) {
    const response = await request.post(path, { data: { message: "test" } });
    expect([404, 405], path).toContain(response.status());
  }
});

test("no visitor page ships an advisor button, popup, or drawer", async ({ page }) => {
  for (const path of ["/", "/services", "/offers", "/contact", "/faq"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const markup = await page.content();
    for (const trace of ["aria-label=\"المساعد", "sweed-advisor", "advisor-popup", "اسأل المساعد"]) {
      expect(markup, `${path} / ${trace}`).not.toContain(trace);
    }
    /* القسم 6: الطريق الوحيد للسؤال هو الفورم الموحد وواتساب. */
    await expect(page.locator('a[href*="wa.me"]').first(), path).toHaveCount(1);
  }
});

test("no visitor page loads an ai bundle", async ({ page }) => {
  const aiRequests: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (/mastra|ai-sdk|openai/i.test(url)) aiRequests.push(url);
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.goto("/services", { waitUntil: "networkidle" });
  expect(aiRequests).toEqual([]);
});
