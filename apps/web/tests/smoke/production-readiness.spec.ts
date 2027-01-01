import { expect, test, type Page } from "@playwright/test";

const publicRoutes = ["/", "/about", "/services", "/offers", "/products", "/portfolio", "/articles", "/faq", "/contact"];

function watchPageHealth(page: Page) {
  const consoleIssues: string[] = [];
  const requestFailures: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleIssues.push(message.text());
    }
  });

  page.on("requestfailed", (request) => {
    const failureText = request.failure()?.errorText ?? "";
    // Browser navigation, favicon requests, and RSC prefetches can be aborted when Playwright moves between pages.
    if (failureText.includes("ERR_ABORTED")) {
      return;
    }

    requestFailures.push(`${request.method()} ${request.url()} ${failureText}`);
  });

  return { consoleIssues, requestFailures };
}

test("production public routes respond and render the shared shell", async ({ page }) => {
  const health = watchPageHealth(page);

  for (const route of publicRoutes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });

    expect(response?.status(), route).toBe(200);
    await expect(page.locator("body"), route).toBeVisible();
    await expect(page.getByTestId("sweed-standard-header"), route).toHaveCount(1);
    await expect(page.locator(".sweed-common-footer"), route).toHaveCount(1);
    await expect(page.locator("body"), route).toContainText("info@sweed.com");
  }

  expect(health.consoleIssues).toEqual([]);
  expect(health.requestFailures).toEqual([]);
});

test("production admin surface is protected", async ({ page }) => {
  const response = await page.request.get("/admin", { failOnStatusCode: false });

  /* 404 لو الدخول مش موصول، وتحويل لصفحة الدخول لو موصول. */
  expect(new URL(response.url()).pathname === "/admin" ? response.status() : 404).toBe(404);
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test("the old AI routes are gone", async ({ page }) => {
  for (const path of ["/api/openai-compatible/v1/chat/completions", "/api/ai/advisor"]) {
    const response = await page.request.post(path, { failOnStatusCode: false, data: {} });
    expect(response.status(), path).toBe(404);
  }
});

test("production SEO endpoints and security headers are present", async ({ page }) => {
  const home = await page.request.get("/");
  const headers = home.headers();

  expect(home.ok()).toBeTruthy();
  expect(headers["content-security-policy"]).toContain("default-src");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["strict-transport-security"]).toContain("max-age=");

  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(sitemap.headers()["content-type"]).toMatch(/xml/);
  expect(await sitemap.text()).toContain("https://sweed.com/");

  const robots = await page.request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Sitemap: https://sweed.com/sitemap.xml");
});

test("production visual checkpoints can render key homepage sections", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes("mobile"), "desktop-only section screenshots keep prod smoke fast");

  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("body")).toContainText("نصنع العلامات التي تقود المستقبل");
  await page.screenshot({ path: testInfo.outputPath("home-hero.png"), fullPage: false });

  for (const [name, selector] of [
    ["services", "#services"],
    ["contact", "#contact"],
  ] as const) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: testInfo.outputPath(`home-${name}.png`), fullPage: false });
  }
});
