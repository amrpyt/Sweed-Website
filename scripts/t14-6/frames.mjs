import { webkit, firefox, devices } from "playwright";
const base = process.argv[2];
const fps = (page) => page.evaluate(() => new Promise((done) => { let n = 0; const t = performance.now(); const go = () => { n++; performance.now() - t > 3000 ? done(Math.round(n / ((performance.now() - t) / 1000))) : requestAnimationFrame(go); }; requestAnimationFrame(go); }));
const css = (page, text) => page.addStyleTag({ content: text });
for (const [name, type, device] of [["safari", webkit, "Desktop Safari"], ["iphone", webkit, "iPhone 14"], ["firefox", firefox, "Desktop Firefox"]]) {
  const browser = await type.launch();
  for (const route of ["/", "/contact", "/go/diagnosis", "/offers", "/services", "/privacy"]) {
    const page = await (await browser.newContext(devices[device])).newPage();
    const t = Date.now();
    await page.goto(base + route, { waitUntil: "networkidle" });
    const load = Date.now() - t;
    const top = await fps(page);
    await page.evaluate(() => { const f = document.querySelector("#kForm, .cf"); scrollTo({ top: f ? f.getBoundingClientRect().top + scrollY - 100 : 1500, behavior: "instant" }); });
    const form = await fps(page);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").map((a) => (a.animationName ?? a.transitionProperty) + "@" + (a.effect.target.className.baseVal ?? a.effect.target.className)).slice(0, 400));
    const count = {}; for (const r of running) count[r] = (count[r] ?? 0) + 1;
    await css(page, "*,*::before,*::after{animation:none!important}");
    const still = await fps(page);
    await css(page, "*{filter:none!important;backdrop-filter:none!important}");
    const flat = await fps(page);
    await css(page, "*{box-shadow:none!important;mask:none!important;-webkit-mask:none!important}");
    const bare = await fps(page);
    console.log("FPS", name, route, JSON.stringify({ load, top, form, still, flat, bare, n: running.length }), JSON.stringify(Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 8)));
    await page.context().close();
  }
  await browser.close();
}
