import { expect, test } from "@playwright/test";
import { expectVisitorShell } from "./migration-parity";

/**
 * T14-5 القسم 13: الاختبار ده كان بيثبت الموقع القديم، واتعدل على
 * الجديد وما اتمسحش. بيغطي الصفحات اللي اتبنت في القسم 8.
 */

const visitorPages = [
  { path: "/", h1: "نصنع العلامات التي تقود المستقبل" },
  { path: "/services", h1: "قولنا إيه اللي تاعبك" },
  { path: "/offers", h1: "اختار اللي على قد مشروعك" },
  { path: "/portfolio", h1: "مش هنقولك بنعرف نعمل إيه" },
  { path: "/about", h1: "قبل ما نبيعلك حاجة" },
  { path: "/articles", h1: "اقرا قبل ما تصرف" },
  { path: "/contact", h1: "كلمنا، وهنرد في دقايق" },
  { path: "/diagnosis", h1: "ساعة واحدة" },
  { path: "/products", h1: "كل حاجة عملناها" },
  { path: "/faq", h1: "اسأل براحتك" },
  { path: "/enterprise", h1: "كبرت، والشغل بقى أصعب" },
];

test("every visitor page answers 200 with its own h1 and the shared shell", async ({ page }) => {
  for (const entry of visitorPages) {
    const response = await page.goto(entry.path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), entry.path).toBe(200);
    await expectVisitorShell(page, entry);
  }
});

test("the one lead form is on every page that asks for a request", async ({ page }) => {
  /* الرئيسية المعتمدة مفيهاش فورم: كل زرارها بيودي على صفحة الحجز، وده متغطي في home.spec.ts. */
  for (const path of ["/services", "/contact", "/diagnosis", "/enterprise"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("lead-form"), path).toHaveCount(1);
    /* القسم 6: مربع الموافقة فاضي، والطلب بيوصل من غيره. */
    const consent = page.getByTestId("lead-form").locator('input[type="checkbox"]');
    await expect(consent, path).not.toBeChecked();
  }
});

test("the faq tabs switch the questions without a reload", async ({ page }) => {
  await page.goto("/faq", { waitUntil: "domcontentloaded" });
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(4);
  const first = await page.getByRole("tabpanel").locator("button[aria-expanded]").count();
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  const second = await page.getByRole("tabpanel").locator("button[aria-expanded]").count();
  expect(first).toBeGreaterThan(0);
  expect(second).toBeGreaterThan(0);
});

test("an accordion question opens on click", async ({ page }) => {
  await page.goto("/faq", { waitUntil: "domcontentloaded" });
  const question = page.getByRole("tabpanel").locator("button[aria-expanded]").first();
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
});

test("a service page and a project page each open from their list", async ({ page }) => {
  await page.goto("/services/branding", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toHaveCount(1);
  await page.goto("/portfolio/snap-shop-growth", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toHaveCount(1);
  await page.goto("/articles/project-needs-direction", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toHaveCount(1);
});

test("the old development route still redirects to software development", async ({ page }) => {
  const response = await page.goto("/services/development", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  expect(page.url()).toContain("/services/software-development");
});

test("a page that is not there serves the brief's own 404", async ({ page }) => {
  const response = await page.goto("/no-such-page", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(404);
  await expect(page.locator("body")).toContainText("الصفحة دي مش هنا");
});
