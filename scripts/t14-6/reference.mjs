/*
 * الصفحات المعتمدة: سيرفر صغير بيعرضها، والمتصفح اللي بيفتحها. أدوات المقارنة
 * كلها بتستخدمه.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = (() => {
  try {
    return require("@playwright/test");
  } catch {
    return require("playwright");
  }
})();
export const REF = "references/approved-t14-6";
const PUBLIC = "apps/web/public/approved";
export const pages = JSON.parse(readFileSync(`${REF}/data/pages.json`, "utf8"));
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = /^\/(images|fonts)\//.test(path)
    ? join(PUBLIC, path)
    : join(REF, path);
  if (!existsSync(file)) return res.writeHead(404).end();
  res
    .writeHead(200, {
      "content-type": MIME[extname(file)] ?? "application/octet-stream",
    })
    .end(readFileSync(file));
}).listen(0);
await new Promise((ok) => server.once("listening", ok));
export const REFBASE = `http://localhost:${server.address().port}`;

export const openBrowser = () =>
  chromium.launch(
    existsSync("/opt/pw-browsers/chromium")
      ? { executablePath: "/opt/pw-browsers/chromium" }
      : {},
  );
export const closeServer = () => server.close();

/** التبديل التلقائي بيقف في الصفحتين، عشان المقارنة تبقى على نفس الوضع. */
export const holdAuto = (page) =>
  page.addInitScript(() => {
    const every = window.setInterval,
      after = window.setTimeout;
    window.setInterval = (fn, ms, ...a) =>
      ms >= 2000 || ms === 100 ? 0 : every(fn, ms, ...a);
    window.setTimeout = (fn, ms, ...a) =>
      ms >= 4000 && ms < 8000 ? 0 : after(fn, ms, ...a);
  });
