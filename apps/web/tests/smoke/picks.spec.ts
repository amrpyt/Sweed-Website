import { expect, test } from "@playwright/test";

/** طلب صاحب الموقع، T14-8 بند 15 و16 و17 و18. */
const branding = "/services/branding";

test("رحلة بناء البراند بتعلم البند وبتشيله، والمبنى ماشي مع العدد", async ({
  page,
}) => {
  await page.goto(branding);
  const rooms = page.locator("#x-core .bc-l li button");
  const percent = page.locator("#x-core .bc-p");
  const count = await rooms.count();
  const share = (picked: number) => `${Math.round((picked / count) * 100)}%`;
  await expect(percent).toHaveText("0%");
  for (const index of [0, 5]) {
    await rooms.nth(index).click();
    await expect(rooms.nth(index)).toHaveAttribute("aria-pressed", "true");
  }
  await expect(percent).toHaveText(share(2));
  /* النزول في الصفحة ما يغيرش اختيارات الزائر. */
  await page.evaluate(() => scrollBy(0, 600));
  await expect(percent).toHaveText(share(2));
  const height = (await rooms.first().boundingBox())!.height;
  await rooms.first().click();
  await expect(rooms.first()).toHaveAttribute("aria-pressed", "false");
  await expect(percent).toHaveText(share(1));
  /* فايرفوكس بيرجع الطول بكسور صغيرة بتختلف من مرة للتانية. */
  expect((await rooms.first().boundingBox())!.height).toBeCloseTo(height, 2);
});

test("سطر الباقة الأنسب بيتغير مع الاختيار وبينزل للباقة", async ({ page }) => {
  await page.goto(branding);
  const line = page.locator("#x-packs [role=status]");
  await expect(line).toHaveText("الأنسب ليك لحد دلوقتيالأساس");
  await page.locator(".bp-n button").last().click();
  await expect(line).toContainText("الشاملة");
  await line.getByRole("button").click();
  await expect(
    page.locator("#x-packs article:not([hidden]) h3"),
  ).toBeInViewport();
});

test("مفيش جملة صور مؤقتة، والسطر اللي تحت القوايم المختصرة جملة واحدة", async ({
  page,
}) => {
  for (const path of ["/services", branding, "/portfolio", "/offers"]) {
    await page.goto(path);
    const text = (await page.locator("main").textContent())!;
    expect(text, path).not.toMatch(/صور مؤقتة|صورة مؤقتة/);
    const lines = await page.locator(".some-of").allTextContents();
    expect(new Set(lines).size, path).toBe(path === "/portfolio" ? 0 : 1);
  }
});
