#!/usr/bin/env node
/**
 * T14-5 القسم 10، آخر سطر: "واضف فحص لينكات بيمشي على كل الصفحات بعد
 * البناء ويفشل مع أي 404."
 *
 * بيشغل سيرفر الإنتاج، يزور كل صفحة، يجمع كل لينك داخلي منها، ويطلب كل
 * واحد. أي 404 بيفشّل الفحص.
 *
 *   bun run links
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const origin = process.env.LINK_CHECK_ORIGIN ?? "http://127.0.0.1:3000";
const startServer = !process.env.LINK_CHECK_ORIGIN;

/** الصفحات اللي بنبدأ منها. باقي اللينكات بتتجمع منها. */
const drafts = [
  "/faq",
  "/enterprise",
  "/products",
  "/go/diagnosis",
  "/portfolio/factory-management",
];
/** زي الموقع الحقيقي يوم النشر: صفحات المراجعة مقفولة، ومفيش لينك ظاهر بيوديلها. */
const draftsClosed = process.env.SHOW_DRAFT_PAGES === "false";
/** صفحات الهبوط مفتوحة للي معاه اللينك، ومفيش صفحة بتوديلها. */
const seeds = ["/", "/privacy", "/offer/asas", "/offer/signs", ...(draftsClosed ? [] : drafts)];

const skipPrefixes = ["/admin", "/api", "/_next"];

async function waitForServer(timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${origin}/`, { redirect: "manual" });
      if (response.status < 500) return true;
    } catch {
      /* السيرفر لسه بيقوم */
    }
    await sleep(1000);
  }
  return false;
}

function internalLinks(html) {
  const found = new Set();
  for (const match of html.matchAll(/(?:href|src)=["'](\/[^"'#?]*)/g)) {
    const path = match[1].replace(/\/$/, "") || "/";
    if (skipPrefixes.some((prefix) => path.startsWith(prefix))) continue;
    if (/\.(?:png|jpe?g|webp|avif|svg|ico|css|js|json|txt|xml|woff2?|mp4)$/i.test(path)) continue;
    found.add(path);
  }
  return found;
}

async function main() {
  let server;
  if (startServer) {
    server = spawn("bun", ["run", "start"], { cwd: "apps/web", stdio: "ignore", detached: true });
    if (!(await waitForServer())) {
      process.kill(-server.pid);
      console.error("Link check: the production server did not come up. Run `bun run build` first.");
      process.exit(1);
    }
  }

  const queue = [...seeds];
  const seen = new Set(queue);
  const failures = [];
  let checked = 0;

  try {
    while (queue.length > 0) {
      const path = queue.shift();
      const response = await fetch(`${origin}${path}`, { redirect: "follow" });
      checked += 1;

      if (response.status === 404 || response.status >= 500) {
        failures.push(`${response.status}  ${path}`);
        continue;
      }

      const type = response.headers.get("content-type") ?? "";
      if (!type.includes("text/html")) continue;

      for (const link of internalLinks(await response.text())) {
        if (seen.has(link)) continue;
        seen.add(link);
        queue.push(link);
      }
    }
  } finally {
    if (server?.pid) {
      try {
        process.kill(-server.pid);
      } catch {
        /* وقف خلاص */
      }
    }
  }

  if (failures.length > 0) {
    console.error(`Link check failed. ${failures.length} of ${checked} pages are broken:\n`);
    for (const failure of failures) console.error(`  ${failure}`);
    process.exit(1);
  }

  console.log(`Link check passed. ${checked} pages, no 404s.`);
}

await main();
