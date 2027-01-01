import { webkit, devices } from "playwright";
const base = process.argv[2];
const fps = (page) => page.evaluate(() => new Promise((done) => { let n = 0; const t = performance.now(); const go = () => { n++; performance.now() - t > 2500 ? done(+(n / ((performance.now() - t) / 1000)).toFixed(1)) : requestAnimationFrame(go); }; requestAnimationFrame(go); }));
for (const [name, type, device] of [["safari", webkit, "Desktop Safari"], ["iphone", webkit, "iPhone 14"]]) {
  const browser = await type.launch();
  for (const route of ["/", "/contact", "/offers", "/services", "/privacy"]) {
    const page = await (await browser.newContext(devices[device])).newPage();
    await page.goto(base + route, { waitUntil: "networkidle" });
    const top = await fps(page);
    await page.evaluate(() => { const f = document.querySelector("#kForm, .cf"); scrollTo({ top: f ? f.getBoundingClientRect().top + scrollY - 100 : 1500, behavior: "instant" }); });
    await page.waitForTimeout(500);
    const out = { top, form: await fps(page) };
    const names = await page.evaluate(() => [...new Set(document.getAnimations().filter((a) => a.playState === "running").map((a) => a.animationName))]);
    for (const only of names) {
      if (!only) continue;
      await page.evaluate((only) => { window.off = document.getAnimations().filter((a) => a.animationName === only && a.playState === "running"); off.forEach((a) => a.pause()); }, only);
      out["-" + only] = await fps(page);
      await page.evaluate(() => off.forEach((a) => a.play()));
    }
    for (const only of names) {
      if (!only) continue;
      await page.evaluate((only) => { window.off = document.getAnimations().filter((a) => a.animationName !== only && a.playState === "running"); off.forEach((a) => a.pause()); }, only);
      out["+" + only] = await fps(page);
      await page.evaluate(() => off.forEach((a) => a.play()));
    }
    await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    out.none = await fps(page);
    console.log("FPS", name, route, JSON.stringify(out));
    await page.context().close();
  }
  await browser.close();
}
