/**
 * سرعة الاستجابة للضغط: بيضغط على لحد 12 زرار في كل صفحة على موبايل بمعالج أبطأ 4 مرات،
 * ويكتب أبطأ استجابة بالمللي. node scripts/t14-6/taps.mjs http://localhost:3000
 */
import { chromium } from "playwright";

const base = process.argv[2];
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(
  ([, path]) => path || "/",
);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
await context.addInitScript(() => {
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries())
      /* الضغط باللمس بس. Escape تحت بتاع الأداة عشان يقفل النافذة، مش ضغطة زائر. */
      if (entry.interactionId && !entry.name.startsWith("key"))
        window.tapTook(
          entry.duration,
          String(entry.target?.textContent).trim().slice(0, 30),
        );
  }).observe({ type: "event", durationThreshold: 16, buffered: true });
});
let slowest = 0;
let where = "";
await context.exposeBinding("tapTook", (_, took, name) => {
  if (took > slowest) [slowest, where] = [took, name];
});
let failed = false;
for (const route of routes) {
  slowest = 0;
  where = "";
  const page = await context.newPage();
  await page.goto(base + route);
  await page.waitForTimeout(800);
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const buttons = page
    .locator("header button, main button:not([type=submit]), main summary")
    .filter({ visible: true });
  let taps = 0;
  for (let i = 0; i < 12 && i < (await buttons.count()); i++) {
    try {
      /* الضغطة بعد ما التمرير يقف، زي الزائر. */
      await buttons.nth(i).scrollIntoViewIfNeeded({ timeout: 1500 });
      await page.waitForTimeout(500);
      await buttons.nth(i).tap({ timeout: 1500 });
      taps++;
    } catch {
      /* الزرار اتغطى بعد الضغطة اللي قبله. */
    }
    await page.waitForTimeout(300);
    if (new URL(page.url()).pathname !== route) {
      await page.goto(base + route);
      await page.waitForTimeout(800);
    } else await page.keyboard.press("Escape");
  }
  failed ||= slowest > 200;
  console.log(
    `${slowest > 200 ? "x " : "ok"} ${route} ${slowest} مللي، ${taps} ضغطة، ${where}`,
  );
  await page.close();
}
await browser.close();
if (failed) process.exit(1);
