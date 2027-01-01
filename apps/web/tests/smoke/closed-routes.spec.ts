import { expect, test } from "@playwright/test";

/**
 * T14-6: المساعد القديم والبروكسي وصفحات التجربة اتشالوا من الكود. الملف ده بدل
 * ai-advisor.spec.ts، وبيتأكد بالتجربة إن مفيش حاجة منهم بترد.
 */

test("المسارات المشالة بترد 404", async ({ request }) => {
  for (const path of [
    "/api/ai/advisor",
    "/api/ai/chat",
    "/api/openai-compatible/v1/chat/completions",
  ]) {
    expect(
      (await request.post(path, { data: { message: "test" } })).status(),
      path,
    ).toBe(404);
  }
  for (const path of [
    "/admin/ai-debug",
    "/admin/offer-funnel",
    "/crm-ai-demo",
    "/midu-clone",
    "/api/admin/ai-debug",
  ]) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(
      404,
    );
  }
});

test("مفيش صفحة بتحمل كود مساعد قديم", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/mastra|ai-sdk|openai/i.test(request.url()))
      requests.push(request.url());
  });
  for (const path of ["/", "/services"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    expect(await page.content(), path).not.toMatch(
      /sweed-advisor|advisor-popup|اسأل المساعد/,
    );
  }
  expect(requests).toEqual([]);
});
