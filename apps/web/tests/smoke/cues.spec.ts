import { expect, test, type Page } from "@playwright/test";
import { draftPages, publicPages } from "./pages";

const pages = [...publicPages, ...draftPages];

for (const path of pages)
  test(`كل علامة بتشاور على حاجة بتتضغط: ${path}`, async ({ page }) => {
    await page.goto(path);
    const lost = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".cue")]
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
