import { expect, test, type Page } from "@playwright/test";
import { draftPages, publicPages } from "./pages";

/**
 * طلب صاحب الموقع، T14-8 بند 14: الشرايط من غير أسهم، بتتحرك لوحدها بهدوء، وبتقف مع
 * الماوس أو اللمس أو الكيبورد، وبتتسحب يمين وشمال، وبتبقى ثابتة مع تقليل الحركة.
 */

const pages = [...publicPages, ...draftPages];
const phone = { width: 390, height: 844 };

const ROW = ".home-offers-section__offersGrid";
const LOOP = "[class*=projectsViewport]";

/** مكان الشريط دلوقتي، سواء بيتسحب جوه إطاره أو بيلف. */
const place = (page: Page, strip: string) =>
  page
    .locator(strip)
    .first()
    .evaluate(
      (node) =>
        Math.abs(node.scrollLeft) +
        new DOMMatrix(getComputedStyle(node.firstElementChild!).transform).m41,
    );

const open = async (page: Page, strip: string) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.locator(strip).first().scrollIntoViewIfNeeded();
  await expect(page.locator(strip).first()).toHaveAttribute("data-strip", /./);
};

const moved = async (page: Page, strip: string, ms = 1000) => {
  const before = await place(page, strip);
  await page.waitForTimeout(ms);
  return Math.abs((await place(page, strip)) - before);
};

test.describe("على الموبايل", () => {
  test.use({ viewport: phone });

  for (const path of pages)
    test(`كل صف مستخبي بيتحرك لوحده ومن غير أسهم: ${path}`, async ({
      page,
    }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const still = () =>
        page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>("main *")]
            .filter(
              (row) =>
                /auto|scroll/.test(getComputedStyle(row).overflowX) &&
                row.offsetHeight > 0 &&
                row.scrollWidth - row.clientWidth > 4 &&
                !row.dataset.strip,
            )
            .map((row) => row.className || row.tagName),
        );
      /* الحركة بتشتغل بعد ما الصفحة تفتح بلحظة. */
      await expect.poll(still).toEqual([]);
      await expect(
        page.locator(".cue-edge, .cue-swipe, .swiper-nav, .car-row button"),
      ).toHaveCount(0);
    });

  test("صف الباقات بيتحرك لوحده وبيقف أول ما الزائر يسحبه", async ({
    page,
  }) => {
    await open(page, ROW);
    await expect.poll(() => place(page, ROW)).toBeGreaterThan(8);
    await page
      .locator(ROW)
      .evaluate((row) => row.scrollBy({ left: -90, behavior: "instant" }));
    await page.waitForTimeout(100);
    expect(await moved(page, ROW)).toBeLessThan(2);
  });
});

test("الماوس بيوقف الشريط وبيسحبه في الناحيتين", async ({ page }) => {
  await open(page, LOOP);
  const start = await place(page, LOOP);
  /* سيرفر الفحص بيرسم كام فريم بس في الثانية، فالمهم إنه اتحرك مش سرعته. */
  await expect
    .poll(async () => Math.abs((await place(page, LOOP)) - start))
    .toBeGreaterThan(8);
  const box = (await page.locator(LOOP).first().boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.move(x, y);
  await page.waitForTimeout(100);
  expect(await moved(page, LOOP)).toBeLessThan(1);
  for (const way of [1, -1]) {
    const before = await place(page, LOOP);
    await page.mouse.down();
    await page.mouse.move(x + way * 80, y, { steps: 8 });
    /* المكان الجديد بيترسم مع الفريم اللي بعد الحركة، والماوس لسه ماسك الشريط. */
    await expect
      .poll(async () => Math.abs((await place(page, LOOP)) - before))
      .toBeGreaterThan(50);
    await page.mouse.up();
    await page.mouse.move(x, y);
    await page.waitForTimeout(900);
  }
});

test("أسهم الكيبورد بتحرك الشريط، والتركيز بيوقفه", async ({ page }) => {
  await open(page, LOOP);
  await page.locator(LOOP).first().focus();
  await page.keyboard.press("ArrowLeft");
  await expect
    .poll(async () => {
      const now = await place(page, LOOP);
      return now > 100;
    })
    .toBe(true);
  /* الخطوة بتخلص بهدوء، وبعدها الشريط بيفضل واقف. */
  await expect.poll(() => moved(page, LOOP)).toBeLessThan(1);
  expect(await moved(page, LOOP, 1500)).toBeLessThan(1);
});

test("مع تقليل الحركة الشريط ثابت خالص", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const strip of [LOOP, "[class*=-section__marquee]"]) {
    await page.locator(strip).first().scrollIntoViewIfNeeded();
    expect(await moved(page, strip)).toBe(0);
    await expect(page.locator(strip).first()).not.toHaveAttribute(
      "data-strip",
      /./,
    );
  }
});
