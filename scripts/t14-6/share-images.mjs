/**
 * صور المشاركة والأيقونات. صورة كل صفحة بتتصور من سما صفحة العطل المعتمدة نفسها وعليها عنوان
 * الصفحة واللوجو الرسمي، فالشكل والخط هما هما.
 *
 *   node scripts/t14-6/share-images.mjs http://localhost:3100
 *
 * اتعاد تشغيله لما عنوان صفحة يتغير.
 */
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = process.argv[2];
const open = (path) =>
  fileURLToPath(new URL(`../../apps/web/public/${path}`, import.meta.url));
await mkdir(open("share"), { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH,
});

const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: "reduce",
});
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [
  ...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g),
].map(([, path]) => path || "/");
const logo = (await readFile(open("sweed-logo-official.svg"), "utf8"))
  .replace(/<\?xml[^>]*>/, "")
  .replace("#261b3e", "#ffffff");

for (const route of routes) {
  const title = /<title>([^<]+)<\/title>/.exec(
    await (await fetch(base + route)).text(),
  )[1];
  const shown = route === "/" ? "في مستوى تاني" : title.replace(/، سويد$/, "");
  await page.goto(`${base}/__share`);
  await page.evaluate(
    ([text, mark]) => {
      const heading = document.querySelector("h1");
      const hero = heading.closest("section") ?? heading.parentElement;
      for (let node = hero; node !== document.body; node = node.parentElement)
        for (const other of node.parentElement.children)
          if (other !== node) other.style.display = "none";
      const words = text.split(" ");
      const cut = Math.max(1, Math.ceil(words.length / 2));
      heading.innerHTML = "<span></span> <em></em>";
      const [first, second] = heading.children;
      first.textContent = words.slice(0, cut).join(" ");
      second.textContent = words.slice(cut).join(" ");
      Object.assign(second.style, { color: "#ff5c93", fontStyle: "normal" });
      for (const other of heading.parentElement.children)
        if (other !== heading) other.style.display = "none";
      document.body.style.cssText = "margin:0;padding:0;overflow:hidden";
      Object.assign(hero.style, {
        height: "630px",
        minHeight: "630px",
        margin: "0",
        padding: "0 0 110px",
        display: "grid",
        placeItems: "center",
        boxSizing: "border-box",
      });
      for (const [name, value] of Object.entries({
        "font-size": text.length > 16 ? "96px" : "116px",
        "white-space": "normal",
        width: "100%",
        "line-height": "1.3",
        "max-width": "none",
        "text-align": "center",
        margin: "0",
        position: "relative",
        "z-index": "5",
      }))
        heading.style.setProperty(name, value, "important");
      heading.parentElement.style.cssText =
        "width:1200px;max-width:none;padding:0;margin:0";
      if (text.length > 16) {
        second.style.display = "block";
        hero.style.paddingBottom = "150px";
      }
      /* السما بعرض الصورة كامل، ونسخة معكوسة تحتها عشان تغطي الطول. */
      const sky = hero.querySelector(".sk-stars");
      const mirror = sky.cloneNode(true);
      Object.assign(sky.style, { height: "434px", top: "0", bottom: "auto" });
      Object.assign(mirror.style, {
        height: "434px",
        top: "auto",
        bottom: "0",
        transform: "scaleX(-1)",
      });
      sky.after(mirror);
      const badge = document.createElement("div");
      badge.innerHTML = mark;
      badge.style.cssText =
        "position:absolute;bottom:64px;left:0;right:0;display:grid;place-items:center;z-index:5";
      badge.firstElementChild.style.width = "210px";
      hero.append(badge);
    },
    [shown, logo],
  );
  await page.evaluate(() => document.fonts.ready);
  const name = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
  await page.screenshot({
    path: open(`share/${name}.jpg`),
    type: "jpeg",
    quality: 86,
  });
}

/* الأيقونة حرف الـ S من اللوجو الرسمي. أيقونة الموبايل لازم خلفية كاملة. */
const icon = await readFile(open("icon.svg"), "utf8");
for (const [file, size, background] of [
  ["icon-96.png", 96, "transparent"],
  ["apple-icon.png", 180, "#ffffff"],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<body style="margin:0;background:${background}">${icon.replace("<svg", `<svg width="${size}" height="${size}" style="display:block"`)}</body>`,
  );
  await page.screenshot({ path: open(file), omitBackground: true });
}
await browser.close();
console.log(`${routes.length} صورة`);
