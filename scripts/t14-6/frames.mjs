import { webkit, devices } from "playwright";
const base = process.argv[2];
const fps = (page) => page.evaluate(() => new Promise((done) => { let n = 0; const t = performance.now(); const go = () => { n++; performance.now() - t > 2500 ? done(+(n / ((performance.now() - t) / 1000)).toFixed(1)) : requestAnimationFrame(go); }; requestAnimationFrame(go); }));
const tries = {
  now: "",
  layer: "svg:has(.gl),.sk-stars,.sk-dove{will-change:transform}",
  layerAll: "main svg,footer svg{will-change:transform}",
  contain: "svg:has(.gl),.sk-stars,.sk-dove{contain:strict}",
  noGlowFilter: ".gl,.gl *{filter:none!important}",
  noSvgFilter: "svg,svg *{filter:none!important}",
  noBackdrop: "*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
  noShadow: "*{box-shadow:none!important;text-shadow:none!important}",
  noBlend: "*{mix-blend-mode:normal!important}",
  noMask: "*{mask:none!important;-webkit-mask:none!important}",
};
const browser = await webkit.launch();
for (const route of ["/", "/contact", "/offers", "/services", "/privacy"]) {
  const page = await (await browser.newContext(devices["Desktop Safari"])).newPage();
  await page.goto(base + route, { waitUntil: "networkidle" });
  const info = await page.evaluate(() => [...document.querySelectorAll(".sk-north,.sk-stars")].map((e) => { const b = e.getBoundingClientRect(); const c = getComputedStyle(e); return [e.className.baseVal, Math.round(b.width), Math.round(b.height), c.position, c.filter, e.parentElement.className.baseVal ?? e.parentElement.className].join("|"); }));
  console.log("FPS info", route, JSON.stringify(info));
  const out = {};
  for (const [name, css] of Object.entries(tries)) {
    const tag = await page.addStyleTag({ content: css || "x{}" });
    const row = [];
    for (const where of ["top", "form"]) {
      await page.evaluate((where) => { const f = document.querySelector("#kForm, .cf"); scrollTo({ top: where === "top" ? 0 : f ? f.getBoundingClientRect().top + scrollY - 100 : 1500, behavior: "instant" }); }, where);
      await page.waitForTimeout(400);
      row.push(await fps(page));
    }
    out[name] = row.join("/");
    await tag.evaluate((t) => t.remove());
  }
  console.log("FPS", route, JSON.stringify(out));
  await page.context().close();
}
await browser.close();
