import { expect, test } from "@playwright/test";
import { draftPages, moved, publicPages } from "./pages";

/** كل صفحات الزوار: بتفتح سليمة، بنفس الهيدر والفوتر، ومن غير أخطاء. */
for (const path of [...publicPages, ...draftPages]) {
  test(`${path} بتفتح سليمة`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400)
        problems.push(`${response.status()} ${response.url()}`);
    });

    const response = await page.goto(path, { waitUntil: "load" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.getByTestId("sweed-standard-header")).toHaveCount(1);
    await expect(page.locator(".sweed-common-footer")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/سويد/);

    /* ننزل لآخر الصفحة عشان كل صورة تتطلب. */
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        scrollTo(0, y);
        await new Promise((done) => setTimeout(done, 40));
      }
    });
    const broken = await page.evaluate(async () => {
      const images = [...document.images];
      await Promise.all(
        images.map(
          (image) =>
            image.complete ||
            new Promise((done) => {
              image.onload = image.onerror = done;
              setTimeout(done, 4000);
            }),
        ),
      );
      return images
        .filter((image) => image.complete && !image.naturalWidth)
        .map((image) => image.currentSrc);
    });
    expect(broken).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
    await expect(page.locator('[role="dialog"]:visible')).toHaveCount(0);
    expect(problems).toEqual([]);
  });
}

test("اللينكات القديمة بتروح لصفحتها الجديدة بتحويل دايم", async ({
  request,
}) => {
  for (const [from, to] of Object.entries(moved)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(response.headers().location, from).toBe(to);
  }
});

test("الرابط الغلط بيفتح صفحة سويد وفيها تلات طرق تكمل منها", async ({
  page,
}) => {
  for (const path of [
    "/no-such-page",
    "/articles/no-such-article",
    "/go/no-such-campaign",
    "/portfolio/no-such-project",
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.locator("h1")).toContainText("الصفحة دي مش هنا");
    for (const href of ["/contact", "/"])
      await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(1);
    await expect(page.locator('main a[href*="wa.me"]')).toHaveCount(1);
  }
});

test("صفحات المراجعة مقفولة عن جوجل وبرة المنيو والفوتر", async ({ page }) => {
  for (const path of draftPages) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute(
      "content",
      /noindex/,
    );
    await expect(
      page.locator(`header a[href="${path}"], footer a[href="${path}"]`),
    ).toHaveCount(0);
  }
});

test("العروض من غير سعر ولا نسبة", async ({ page }) => {
  await page.goto("/offers");
  const text = (await page.locator("main").innerText()) ?? "";
  expect(text).not.toMatch(/\d[\d,.\s]*\s*(?:جنيه|EGP|ج\.?\s?م)/u);
  expect(text).not.toMatch(/\d+\s*%/u);
});

test("عناوين الأمان موجودة، والموقع مقفول عن جوجل", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).not.toMatch(
    /https:(?!\/\/www\.youtube-nocookie\.com)/,
  );
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(publicPages.length);
});
