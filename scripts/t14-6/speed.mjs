/**
 * سرعة كل صفحة على موبايل متوسط بأداة Lighthouse، 3 مرات لكل صفحة وبناخد اللي في النص.
 * بيقع لو صفحة عدت الحد. node scripts/t14-6/speed.mjs http://localhost:3000 [ملف النتيجة]
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const [base, out] = process.argv.slice(2);
const limit = { lcp: 2500, cls: 0.1, tbt: 300 };
/* الرئيسية: كلمات العنوان بتظهر واحدة ورا التانية في التصميم المعتمد، والأداة بتحسب بعد آخر كلمة. */
const known = { "/": { lcp: 4600 } };

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(
  ([, path]) => path || "/",
);

const measure = (url) => {
  const json = execFileSync(
    "npx",
    [
      "--yes",
      "lighthouse@13.9.1",
      url,
      "--quiet",
      "--output=json",
      "--only-categories=performance",
      "--chrome-flags=--headless=new --no-sandbox",
    ],
    { maxBuffer: 1 << 28, encoding: "utf8" },
  );
  const { audits } = JSON.parse(json);
  return {
    lcp: Math.round(audits["largest-contentful-paint"].numericValue),
    cls: Number(audits["cumulative-layout-shift"].numericValue.toFixed(3)),
    tbt: Math.round(audits["total-blocking-time"].numericValue),
    kb: Math.round(audits["total-byte-weight"].numericValue / 1024),
  };
};

const rows = [];
let failed = false;
for (const route of routes) {
  const runs = [1, 2, 3]
    .map(() => measure(base + route))
    .sort((a, b) => a.lcp - b.lcp);
  const row = { route, ...runs[1] };
  const max = { ...limit, ...known[route] };
  const over = Object.keys(max).filter((key) => row[key] > max[key]);
  failed ||= over.length > 0;
  rows.push(row);
  console.log(
    `${over.length ? "x " : "ok"} ${route} LCP ${row.lcp} CLS ${row.cls} TBT ${row.tbt} ${row.kb}KB ${over.join(" ")}`,
  );
}
if (out) writeFileSync(out, JSON.stringify(rows, null, 1));
if (failed) process.exit(1);
