import { expect, test } from "@playwright/test";
import { wrongAccess } from "../access";
import { draftPages, publicPages } from "./pages";

const widths = [360, 390, 768, 1024, 1440, 1920];

for (const path of publicPages)
  test(`${path} صورة المشاركة والبيانات المنظمة سليمة`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    const tag = (name: string) =>
      new RegExp(`<meta property="${name}" content="([^"]+)"`).exec(html)?.[1];
    const image = await request.get(new URL(tag("og:image")!).pathname);
    expect([image.status(), image.headers()["content-type"]]).toEqual([
      200,
      "image/jpeg",
    ]);
    expect(tag("og:title")).toBe(/<title>([^<]+)<\/title>/.exec(html)![1]);
    expect(
      new URL(/<link rel="canonical" href="([^"]+)"/.exec(html)![1]!).pathname,
    ).toBe(path);
    for (const [, json] of html.matchAll(
      /<script type="application\/ld\+json">([^<]+)<\/script>/g,
    )) {
      expect(JSON.parse(json!)["@graph"].length).toBeGreaterThan(0);
      expect(json).not.toMatch(/rating|review|price|offers"/i);
    }
  });

for (const path of [...publicPages, ...draftPages]) {
  test(`${path} من غير تمرير بالعرض على كل المقاسات`, async ({ page }) => {
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(60);
      const extra = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(extra, `عرض ${width}`).toBeLessThanOrEqual(0);
    }
  });

  for (const width of [390, 1440])
    test(`${path} فحص سهولة الاستخدام على ${width}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      /* سلوك الصفحة بيشتغل بعد التحميل، وساعتها الأجزاء الباهتة بتكمل ظهورها. */
      await page.waitForTimeout(700);
      expect(await wrongAccess(page)).toEqual([]);
    });
}

test("التنقل بالكيبورد: كل محطة باينة وعليها علامة تركيز", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ["/", "/contact", "/offers", "/services/branding"]) {
    await page.goto(path);
    await page.waitForTimeout(500);
    const seen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(30);
      const stop = await page.evaluate(() => {
        const node = document.activeElement as HTMLElement;
        if (!node || node === document.body) return null;
        const style = getComputedStyle(node);
        const box = node.getBoundingClientRect();
        return {
          name: `${node.tagName} ${node.className} ${node.textContent?.trim().slice(0, 30)}`,
          marked: style.outlineStyle !== "none" || style.boxShadow !== "none",
          visible: box.width > 0 && box.height > 0,
        };
      });
      if (!stop) break;
      seen.add(stop.name);
      expect(stop.visible, `${path}: ${stop.name}`).toBe(true);
      expect(stop.marked, `${path}: ${stop.name} من غير علامة تركيز`).toBe(
        true,
      );
    }
    expect(seen.size).toBeGreaterThan(15);
  }
});

test("تقليل الحركة: الصفحة كاملة ومفيش حاجة بتتحرك", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of publicPages) {
    await page.goto(path);
    await page.waitForTimeout(700);
    const moving = await page.evaluate(() =>
      document
        .getAnimations()
        .filter(
          (item) =>
            item.playState === "running" &&
            item.effect!.getComputedTiming().endTime === Infinity,
        )
        .map((item) => (item as CSSAnimation).animationName),
    );
    expect(moving, path).toEqual([]);
    const hidden = await page.evaluate(() =>
      /* كلام التبويبات والشرايح المقفولة مستخبي بقصد، فالفحص على العناوين وكل حاجة بتظهر مع النزول. */
      [...document.querySelectorAll<HTMLElement>("main :is(h1, h2, .reveal)")]
        .filter(
          (node) =>
            node.offsetParent &&
            node.checkVisibility() &&
            !node.checkVisibility({ opacityProperty: true }),
        )
        .map((node) => `${node.className} ${node.textContent?.slice(0, 30)}`),
    );
    expect(hidden, path).toEqual([]);
  }
});
