import { expect, test, type Page } from "@playwright/test";
import { draftPages, publicPages } from "./pages";

const pages = [...publicPages, ...draftPages];

/**
 * طلب صاحب الموقع: أي حاجة مستخبية بالعرض على الموبايل يبان إن في بعدها، وأي مكان
 * بيتضغط أو بيتسحب يبان إنه تفاعلي.
 */

const phone = { width: 390, height: 844 };

test.describe("علامات السحب على الموبايل", () => {
  test.use({ viewport: phone });

  for (const path of pages)
    test(`مفيش صف مستخبي من غير علامة: ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const missing = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("main *")]
          .filter((row) => {
            const { overflowX } = getComputedStyle(row);
            return (
              /auto|scroll/.test(overflowX) &&
              row.offsetHeight > 0 &&
              row.scrollWidth - row.clientWidth > 4
            );
          })
          .filter((row) => {
            const cue = row.nextElementSibling as HTMLElement | null;
            const marked =
              cue?.matches('[data-cue="swipe"], [data-cue="edge"]') &&
              cue.offsetWidth > 0;
            /* شريط الفريق ليه سهمين في التصميم المعتمد. */
            return !marked && !cue?.matches(".swiper-nav");
          })
          .map((row) => row.className || row.tagName),
      );
      expect(missing).toEqual([]);
    });

  test("عداد الباقات بيمشي مع السهم وفي الآخر بيرجع للأول", async ({
    page,
  }) => {
    await page.goto("/");
    const cue = page.locator("#offers [data-cue=swipe]");
    const count = cue.locator(".cue-count b");
    const arrow = cue.getByRole("button");
    await expect(count).toHaveText("1");
    for (const now of ["2", "3", "1"]) {
      await arrow.click();
      await expect(count).toHaveText(now);
      await page.waitForTimeout(700);
    }
  });

  test("سهم الشريط الثابت بيختفي لما توصل لآخره", async ({ page }) => {
    await page.goto("/services");
    const edge = page.locator("nav.vt [data-cue=edge]");
    await expect(edge).toBeVisible();
    await page
      .locator("nav.vt > div")
      .evaluate((row) => row.scrollTo({ left: -row.scrollWidth }));
    await expect(edge).toBeHidden();
  });
});

for (const path of pages)
  test(`كل علامة بتشاور على حاجة بتتضغط: ${path}`, async ({ page }) => {
    await page.goto(path);
    const lost = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".cue:not(.cue-swipe)")]
        .filter((cue) => {
          const target = cue.dataset.of
            ? cue.closest("section")?.querySelector(cue.dataset.of)
            : cue.nextElementSibling;
          return !target?.querySelector(
            "button, input, summary, [tabindex], .web-solution-card",
          );
        })
        .map((cue) => cue.textContent),
    );
    expect(lost).toEqual([]);
  });

const show = async (page: Page) => {
  await page.goto("/services/consulting");
  await page.locator("#x-pain [data-cue]").scrollIntoViewIfNeeded();
  return page.locator("#x-pain [data-cue]");
};

test("الحركة بتقف أول ما الزائر يضغط", async ({ page }) => {
  const cue = await show(page);
  await page.evaluate(() => scrollBy(0, 300));
  await expect(cue).toHaveAttribute("data-moving", "");
  await page.locator("#x-pain .bz-o button").first().click();
  await expect(cue).not.toHaveAttribute("data-moving", "");
  await expect(cue).toBeVisible();
});

test("اللي طالب تقليل الحركة بيشوف العلامة ثابتة", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cue = await show(page);
  await page.evaluate(() => scrollBy(0, 300));
  await page.waitForTimeout(600);
  await expect(cue).toBeVisible();
  await expect(cue).not.toHaveAttribute("data-moving", "");
});
