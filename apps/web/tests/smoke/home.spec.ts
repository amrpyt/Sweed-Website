import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { press } from "./press";

/**
 * T14-6: الرئيسية المعتمدة. الملف ده بدل homepage-visual.spec.ts اللي كان بيثبت
 * الرئيسية المرفوضة، وكل فحص كان فيه ليه مقابل هنا على الصفحة المعتمدة.
 * الشكل نفسه بيتقارن بالصور في scripts/t14-6/compare.mjs.
 */

const bank = JSON.parse(
  readFileSync(
    new URL("../../content/ask-sweed.json", import.meta.url),
    "utf8",
  ),
) as { q: { q: string; a: string; n: [string, string][] }[] };

const approved = readFileSync(
  new URL(
    "../../../../references/approved-t14-6/texts/home.txt",
    import.meta.url,
  ),
  "utf8",
)
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean)
  /* الفرق الوحيد: رسالة الفيديو بقت بتقول الحقيقة، إنه لسه بيتجهز. */
  .map((line) =>
    line === "الفيديو التعريفي بيشتغل هنا في الموقع نفسه"
      ? "الفيديو لسه بيتجهز"
      : line,
  );

const open = async (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on(
    "console",
    (message) => message.type() === "error" && errors.push(message.text()),
  );
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  return errors;
};

test("النص كامل وظاهر من غير JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const main = (await page.locator("main").innerText()).replace(/\s+/g, " ");
  for (const line of ["مشروعك؟", "سويد؟", "بنسمعك الأول"])
    expect(main).toContain(line);
  const all = ((await page.locator("main").textContent()) ?? "").replace(
    /\s+/g,
    " ",
  );
  for (const line of approved)
    expect(all, line).toContain(line.replace(/\s+/g, " "));
  const hidden = await page
    .locator("main section")
    .evaluateAll((nodes) =>
      nodes
        .filter(
          (node) =>
            getComputedStyle(node).opacity === "0" ||
            getComputedStyle(node).visibility === "hidden",
        )
        .map((n) => n.id),
    );
  expect(hidden).toEqual([]);
  await context.close();
});

test("عنوان رئيسي واحد والأقسام بترتيبها", async ({ page }) => {
  const errors = await open(page);
  await expect(page.locator("h1")).toHaveCount(1);
  expect(
    await page.locator("main > section, main > div > section").count(),
  ).toBeGreaterThanOrEqual(11);
  expect(errors).toEqual([]);
});

test("مفيش سحب بالعرض على أصغر موبايل", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await open(page);
  const extra = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(extra).toBeLessThanOrEqual(0);
});

test("كل مشكلة بتطلع الخدمة المناسبة وبتوصل للحجز", async ({ page }) => {
  await open(page);
  const cards = page.locator("[data-problem-card]");
  const count = await cards.count();
  expect(count).toBe(6);
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    await card.click();
    await expect(card).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("home-direction-service")).toHaveText(
      (await card.getAttribute("data-service"))!,
    );
  }
  await page.locator("[data-problems-visual] button").click();
  await page.waitForURL(/\/contact\?source=home-compass&problem=/);
});

test("الأسئلة: واحد بس مفتوح", async ({ page }) => {
  await open(page);
  const buttons = page.locator(
    ".home-faq-blog-section__faqItem > h3 button, .home-faq-blog-section__faqItem > button",
  );
  const total = await page.locator(".home-faq-blog-section__faqItem").count();
  expect(await buttons.count()).toBe(total);
  for (let i = 0; i < total; i++) {
    if ((await buttons.nth(i).getAttribute("aria-expanded")) !== "true")
      await press(buttons.nth(i));
    await expect(buttons.nth(i)).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.locator('.home-faq-blog-section__faqItem[data-open="true"]'),
    ).toHaveCount(1);
  }
});

test("خط الخدمات: الثمانية بيوصلهم الزائر، وكل واحدة بتنور كارت الخدمة", async ({
  page,
}) => {
  await open(page);
  const line = page.locator(".h2k");
  const buttons = line.locator("button");
  await expect(buttons).toHaveCount(8);
  await line.scrollIntoViewIfNeeded();
  await expect(buttons.first()).toBeInViewport({ ratio: 0.9 });
  for (let i = 0; i < 8; i++) {
    await buttons.nth(i).scrollIntoViewIfNeeded();
    await expect(buttons.nth(i)).toBeInViewport({ ratio: 0.9 });
    await press(buttons.nth(i));
    await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("[class*=serviceItem].lit")).toHaveCount(1);
    /* النجمة واقفة على الأيقونة المختارة حتى والخط متسحوب. */
    await expect
      .poll(() =>
        line.evaluate((el, at) => {
          const centre = (item: Element) => {
            const box = item.getBoundingClientRect();
            return box.left + box.width / 2;
          };
          const icon = el.querySelectorAll("button .bic")[at]!;
          return Math.abs(centre(el.querySelector(".h2t")!) - centre(icon));
        }, i),
      )
      .toBeLessThan(4);
  }
});

test("الفيديو بيفتح ويتقفل", async ({ page }) => {
  await open(page);
  await page.locator(".home-video-dialog__trigger").click();
  const dialog = page.locator(".home-video-dialog__dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("أسهم السلايدر بتحرك الكروت", async ({ page }) => {
  await open(page);
  const row = page.locator(".car-row").first();
  await row.scrollIntoViewIfNeeded();
  const track = page.locator("[class*=projectsViewport] > *").first();
  const place = () =>
    track.evaluate(
      (node) => new DOMMatrix(getComputedStyle(node).transform).m41,
    );
  await page.waitForTimeout(300);
  const before = await place();
  await row.locator("button").last().click();
  await expect
    .poll(async () => Math.abs((await place()) - before))
    .toBeGreaterThan(100);
});

test("الباقات بتفتح الحجز ومعاها اسم الباقة", async ({ page }) => {
  await open(page);
  await page.locator(".home-offers-section__offerAction").first().click();
  await page.waitForURL(/\/contact\?source=home-offers&package=/);
});

test("كل لينك في الرئيسية بيفتح حاجة موجودة", async ({ page }) => {
  await open(page);
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((nodes) => [
      ...new Set(nodes.map((node) => node.getAttribute("href")!)),
    ]);
  for (const href of hrefs) {
    if (href.startsWith("/"))
      expect((await page.request.get(href)).status(), href).toBe(200);
    else if (href === "#social") continue;
    else if (href.startsWith("#"))
      await expect(page.locator(href), href).toHaveCount(1);
    else expect(href).toMatch(/^(https:|tel:|mailto:)/);
  }
});

test("اسأل سويد بيرد، ومحادثته بتكمل بعد التنقل", async ({ page }) => {
  await open(page);
  await page.locator(".sal-b").click();
  const panel = page.locator("#sal-p");
  await expect(panel).toBeVisible();
  await expect(panel.locator(".sal-r")).toHaveCount(1);
  await panel.locator(".sal-o button").first().click();
  await expect(panel.locator(".sal-r:not(.wait)")).toHaveCount(3);
  await panel.locator("input").fill("الأسعار كام");
  await panel.locator("form button").click();
  await expect(panel.locator(".sal-r:not(.wait)")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(page.locator(".sal-b")).toBeFocused();
  await page.reload();
  await page.locator(".sal-b").click();
  await expect(panel.locator(".sal-r")).toHaveCount(5);
});

test("كل اختيار في اسأل سويد بيفتح وجهته", async ({ page, request }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  const catalog = await page
    .locator("header a[aria-label*=الكتالوج]")
    .first()
    .getAttribute("href");
  await page.locator(".sal-b").click();
  const panel = page.locator("#sal-p");
  const ask = async (question: string) => {
    const before = await panel.locator(".sal-r:not(.wait)").count();
    await panel.locator("input").fill(question);
    await panel.locator("form button").click();
    await expect(panel.locator(".sal-r:not(.wait)")).toHaveCount(before + 2);
  };
  const pages = new Set<string>();
  for (const { q, a, n } of bank.q) {
    await ask(q);
    await expect(panel.locator(".sal-r").last()).toHaveText(a);
    const options = panel.locator(".sal-o > *");
    await expect(options).toHaveText(n.map(([label]) => label));
    for (const [i, [label, to]] of n.entries()) {
      const href = await options.nth(i).getAttribute("href");
      if (to.startsWith("AQ")) expect(href, label).toBeNull();
      else if (to === "wa") expect(href, label).toMatch(/^https:\/\/wa\.me\//);
      else if (to === "catalog") expect(href, label).toBe(catalog);
      else pages.add(href!);
    }
  }
  expect(pages.size).toBe(11);
  for (const path of pages)
    expect((await request.get(path)).status(), path).toBe(200);
});

test("زرار واتساب على رقم الشركة وبرسالة جاهزة", async ({ page }) => {
  await open(page);
  const href = (await page.locator(".sal-w").getAttribute("href"))!;
  expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+/);
});

test("زرار فوق بيرجع لأول الصفحة", async ({ page }) => {
  await open(page);
  await page.evaluate(() => scrollTo({ top: 3000, behavior: "instant" }));
  await page.locator(".back-to-top__backToTop").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
});

test("مع تقليل الحركة كل حاجة ظاهرة وثابتة", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await open(page);
  await expect(
    page.locator("[class*=projectsViewport] [aria-hidden=true][class*=card]"),
  ).toHaveCount(0);
  const faded = await page
    .locator("main section, main article")
    .evaluateAll(
      (nodes) =>
        nodes.filter((node) => getComputedStyle(node).opacity === "0").length,
    );
  expect(faded).toBe(0);
  await context.close();
});
