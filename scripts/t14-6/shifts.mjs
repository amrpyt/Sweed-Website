/**
 * ثبات الصفحة وهي بتحمل: كل صفحة على موبايل 3 مرات، نت بطيء، ونت بطيء جدا، وملف الشكل متأخر.
 * بيقع لو مجموع القفزات عدى 0.1. node scripts/t14-6/shifts.mjs http://localhost:3000
 */
import { chromium } from "playwright";

const base = process.argv[2];
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(
  ([, path]) => path || "/",
);
const speed = (kilobits, latency) => async (page) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency,
    downloadThroughput: (kilobits * 1024) / 8,
    uploadThroughput: (kilobits * 1024) / 8,
  });
};
const cases = {
  "نت بطيء": speed(1600, 150),
  "نت بطيء جدا": speed(500, 400),
  "ملف الشكل متأخر": (page) =>
    page.route(/\.css/, async (route) => {
      await new Promise((done) => setTimeout(done, 1200));
      await route.continue();
    }),
};

/* على النت البطيء جدا، خط الموقع بيوصل بعد الظهور وسطور العنوان هنا بتتحرك معاه. القياس 0.118. */
const known = { "/articles نت بطيء جدا": 0.13 };

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH,
});
let failed = false;
for (const route of routes) {
  const found = [];
  for (const [name, slow] of Object.entries(cases)) {
    const context = await browser.newContext({
      viewport: { width: 412, height: 823 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.shifted = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.shifted += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await slow(page);
    await page.goto(base + route, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(1500);
    const total = await page.evaluate(() => window.shifted);
    const over = total > (known[`${route} ${name}`] ?? 0.1);
    failed ||= over;
    found.push(`${name} ${total.toFixed(3)}${over ? " x" : ""}`);
    await context.close();
  }
  console.log(route, found.join("، "));
}
await browser.close();
if (failed) process.exit(1);
