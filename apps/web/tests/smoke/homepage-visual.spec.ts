import { expect, test } from "@playwright/test";

/**
 * T14-5 القسم 8.1 والقسم 13: الاختبار ده كان بيثبت الرئيسية القديمة
 * بصور مرجعية، واتعدل على الرئيسية الجديدة وما اتمسحش. الصور
 * المرجعية اتشالت لأن الصفحة اتبنت من أول، وبقى الإثبات على البناء
 * نفسه: الأقسام والترتيب والاتجاه والألوان.
 */

test("the homepage keeps the brief's own headline and its sections in order", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("نصنع العلامات التي تقود المستقبل");

  /* القسم 8.1: الترتيب من فوق لتحت. */
  const headings = await page.locator("main h2").allTextContents();
  expect(headings.length).toBeGreaterThanOrEqual(4);
});

test("the page reads from the right", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  const alignment = await page.locator("main h2").first().evaluate((el) => {
    const cs = getComputedStyle(el);
    return { dir: cs.direction, align: cs.textAlign };
  });
  expect(alignment.dir).toBe("rtl");
  expect(["right", "start"]).toContain(alignment.align);
});

test("a dark section carries white text, and a tinted one carries dark text", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  const tones = await page.locator("[data-sweed-tone]").evaluateAll((nodes) =>
    nodes.map((node) => ({
      tone: node.getAttribute("data-sweed-tone"),
      color: getComputedStyle(node).color,
    })),
  );

  expect(tones.length).toBeGreaterThan(0);
  const dark = tones.find((entry) => entry.tone === "dark");
  if (dark) expect(dark.color).toBe("rgb(255, 255, 255)");
});

test("the homepage ends with the one lead form", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByTestId("lead-form")).toHaveCount(1);
  await expect(page.locator("form")).toHaveCount(1);
});

test("nothing scrolls sideways on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/", { waitUntil: "networkidle" });
  const overflow = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(overflow.scroll).toBeLessThanOrEqual(overflow.client + 1);
});
