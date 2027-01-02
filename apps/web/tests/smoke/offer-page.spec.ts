import { expect, test } from "@playwright/test";
import { wrongAccess } from "../access";
import { press } from "./press";

const pages = ["/offer/asas", "/offer/signs"];
const NUMBER = "SW-270101-AB12";

for (const path of pages) {
  test(`${path} مظبوطة على كل المقاسات، وكل عنوان في سطر واحد`, async ({
    page,
  }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    for (const width of [360, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(150);
      const wrong = await page.evaluate(() => {
        const root = document.documentElement;
        const long = [...document.querySelectorAll<HTMLElement>("h2")].filter(
          (title) =>
            title.offsetHeight >
            2 * parseFloat(getComputedStyle(title).fontSize) + 24,
        );
        return [
          root.scrollWidth - root.clientWidth,
          ...long.map((title) => title.textContent),
        ];
      });
      expect(wrong, `عرض ${width}`).toEqual([0]);
    }
  });

  for (const width of [390, 1440])
    test(`${path} فحص سهولة الاستخدام على ${width}`, async ({
      page,
      browserName,
    }) => {
      test.skip(browserName !== "chromium");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.waitForTimeout(500);
      expect(await wrongAccess(page)).toEqual([]);
    });
}

test("الصفحة مقفولة عن جوجل، ومش في القايمة ولا خريطة الموقع، ومن غير قايمة تاخد الزائر بعيد", async ({
  page,
  request,
}) => {
  const map = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(page.locator("header")).toHaveCount(0);
    expect(map).not.toContain(path);
  }
  await page.goto("/");
  await expect(page.locator('a[href^="/offer/"]')).toHaveCount(0);
  expect((await request.get("/offer/not-there")).status()).toBe(404);
});

test("مفيش عداد ولا سعر قديم ولا رأي عميل من غير بيانات حقيقية", async ({
  page,
}) => {
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator("[data-end], .was, .proof")).toHaveCount(0);
  }
});

test("العينة بتتكبر وبتتقفل", async ({ page }) => {
  await page.goto("/offer/asas", { waitUntil: "networkidle" });
  await press(page.locator(".sam [data-zoom]").first());
  const box = page.locator("#zoom");
  await expect(box).toBeVisible();
  await expect(box.locator("img")).toHaveAttribute("src", /offer-page-card/);
  await box.locator("button").click();
  await expect(box).toBeHidden();
});

test("الفورم: الغلط بيتقال، والفشل معاه واتساب، والنجاح برقم ومعاه اللي الزائر علم عليه", async ({
  page,
}) => {
  await page.route("**/api/requests", (route) =>
    route.fulfill({ status: 503, json: { ok: false } }),
  );
  await page.goto("/offer/asas?utm_campaign=test", {
    waitUntil: "networkidle",
  });
  const pain = page.locator("[data-pain]").nth(1);
  await press(pain);
  await expect(pain).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#pain .say")).toContainText("1 من 6");

  const form = page.locator("#ask form");
  const send = form.locator("[type=submit]");
  await press(send);
  await expect(form.locator(".er")).toHaveCount(2);
  await expect(form.locator("[name=n]")).toBeFocused();
  await form.locator("[name=n]").fill("محمد علي");
  await form.locator("[name=t]").fill("٠١٠١٢٣٤٥٦٧٨");
  await expect(form.locator(".er")).toHaveCount(0);
  await press(form.getByRole("radio", { name: "لسه فكرة" }));
  await press(send);
  await expect(
    form.locator('a[href="https://wa.me/201068274662"]'),
  ).toBeVisible();

  const bodies: string[] = [];
  await page.unroute("**/api/requests");
  await page.route("**/api/requests", (route) => {
    bodies.push(route.request().postData() ?? "");
    return route.fulfill({ status: 201, json: { ok: true, number: NUMBER } });
  });
  await press(send);
  await expect(page.locator("#ask .done")).toContainText("محمد");
  await expect(page.locator("#ask .done")).toContainText(NUMBER);
  const { request } = JSON.parse(bodies[0]!) as { request: object };
  expect(request).toMatchObject({
    form: "landing",
    offer: "asas",
    page: "/offer/asas",
    option: "لسه فكرة",
    pains: [await pain.getAttribute("data-pain")],
    utm: { campaign: "test" },
  });
});
