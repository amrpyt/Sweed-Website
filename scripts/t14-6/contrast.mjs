/** كل كلام تباينه أقل من 4.5 في كل الصفحات، بالرقم واللون. node scripts/t14-6/contrast.mjs <عنوان الموقع> */
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.argv[2];
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(
  ([, path]) => path || "/",
);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH,
});
const found = new Map();
for (const width of [390, 1440]) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(base + route);
    const { violations } = await new AxeBuilder({ page })
      .withRules(["color-contrast"])
      .analyze();
    for (const node of violations.flatMap((item) => item.nodes)) {
      const {
        fgColor,
        bgColor,
        contrastRatio,
        fontSize,
        expectedContrastRatio,
      } = node.any[0].data;
      const key = [
        contrastRatio,
        expectedContrastRatio,
        fgColor,
        bgColor,
        fontSize,
        String(node.target).slice(-60),
      ].join("  ");
      found.set(key, [...(found.get(key) ?? []), `${route}@${width}`]);
    }
    await page.close();
  }
}
await browser.close();
for (const [key, where] of [...found].sort())
  console.log(key, " ", where.length, where.slice(0, 3).join(" "));
