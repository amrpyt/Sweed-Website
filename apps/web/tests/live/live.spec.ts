import { expect, test } from "@playwright/test";
import { publicPages } from "../smoke/pages";

for (const path of ["/", "/contact"])
  test(`الصفحة ${path} بتفتح من غير أعطال`, async ({ page, baseURL }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.name));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    /* لو اللينك مقفول بدخول Vercel، بيحول على صفحة تانية فيها عنوان وفورم وبترد 200. */
    expect(new URL(page.url()).host, "اللينك حول على موقع تاني").toBe(
      new URL(baseURL!).host,
    );
    await expect(page.locator("h1").first()).toBeVisible();
    if (path === "/contact")
      await expect(page.locator("form").first()).toBeAttached();
    expect(errors).toEqual([]);
  });

test("فحص الصحة بيقول سليم", async ({ request }) => {
  const response = await request.get("/api/health", { maxRedirects: 0 });
  /* النسخ القديمة من الموقع مفيهاش الصفحة دي. */
  test.skip(response.status() === 404, "الموقع لسه على نسخة قديمة");
  expect(await response.json()).toEqual({ ok: true });
});

test("كل صفحات الموقع بتفتح", async ({ request }) => {
  for (const path of publicPages)
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(
      200,
    );
});
