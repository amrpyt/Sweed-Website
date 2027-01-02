/*
 * مقارنة صفحات الموقع بالصفحات المعتمدة: عدد الأقسام، والطول، والصورة، والنص.
 *
 *   node scripts/t14-6/compare.mjs --base http://localhost:3000 --out <مجلد> [/ /about ...]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import {
  REF,
  REFBASE,
  closeServer,
  holdAuto,
  openBrowser,
  pages,
} from "./reference.mjs";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const BASE = arg("--base", "http://localhost:3000"),
  OUT = arg("--out", "compare-report"),
  CALM = process.argv.includes("--calm");
const wanted = process.argv
  .slice(2)
  .filter((a, i, all) => a.startsWith("/") && !all[i - 1]?.startsWith("--"));
const list = wanted.length
  ? pages.filter((p) => wanted.includes(p.route))
  : pages;
const WIDTHS = [
  [390, 844],
  [768, 1024],
  [1440, 900],
];
mkdirSync(OUT, { recursive: true });

/* السلايدرات والعدادات والنجمة المتحركة بتتغطى في الاتنين. */
const MOVING = process.argv.includes("--all")
  ? ".__none"
  : "[class*=projectsTrack],[class*=articlesGrid],[class*=marquee-section__track],[class*=testimonials-section__track],.h2k,[data-count],.marquee,[data-timer],.sl-track,.wl-t,.mq-t";
/* علامات اضغط واسحب إضافة بطلب صاحب الموقع بعد الاعتماد، فبتتخفي هنا والمقارنة بتثبت إن الباقي زي ما هو. */
const CUES = "[data-cue]";
/* ملفات النص المعتمدة فيها كلام بعض الرسومات من غير بعض، فبنجرب القراية بيه ومن غيره. */
const texts = (root, skip = "svg") => {
  const out = [];
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (n.parentElement.closest(`script,style,template,noscript,[data-cue],${skip}`))
      continue;
    const t = n.data.replace(/\s+/g, " ").trim();
    if (t) out.push(t);
  }
  return out;
};

/* الفروق المسموحة في القسم 6: رسايل العرض بالسلوك الحقيقي، والعداد قبل ما يعد. */
const DEMO = {
  "الفيديو التعريفي بيشتغل هنا في الموقع نفسه": "الفيديو لسه بيتجهز",
};
/* سطر العرض في جواب الحجز اتشال، ومكانه رقم الطلب بعد الحفظ. */
const GONE = "نموذج للعرض، مفيش حاجة اتبعتت فعلا";
const allowed = ({ approved, site }) =>
  DEMO[approved] === site ||
  (/^\+?0%?$/.test(approved ?? "") && /^\+?\d+%?$/.test(site ?? ""));

/* كلام المظروف في المعتمد بيتكتب بعد التحميل، وفي الموقع جاي جاهز من السيرفر. */
const EARLY = {
  articles: [
    "افتح المقال",
    "الاستشارات، 6 دقايق",
    "ليه بتتعب كتير والنتيجة قليلة؟",
  ],
};
const withEarly = (name, list) => {
  const [before, ...lines] = EARLY[name] ?? [];
  return before
    ? list.flatMap((x) => (x === before ? [...lines, x] : [x]))
    : list;
};

const capture = async (browser, url, [width, height]) => {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: CALM ? "reduce" : "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on(
    "console",
    (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)),
  );
  await holdAuto(page);
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const raw = await page.evaluate(
    `(() => { const texts = ${texts}; const main = document.querySelector("main"); return { main: texts(main), header: texts(document.querySelector("header")), footer: texts(document.querySelector("footer.sweed-common-footer")) }; })()`,
  );
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = "eager";
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 45));
    }
    await Promise.all(
      [...document.images].map((i) =>
        i.complete
          ? 0
          : new Promise((r) => {
              i.onload = i.onerror = r;
              setTimeout(r, 8000);
            }),
      ),
    );
    scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 900));
  });
  await page.addStyleTag({
    content: `${CUES}{display:none!important} ${MOVING}{visibility:hidden!important} *,*::before,*::after{transition:none!important;caret-color:transparent!important}`,
  });
  await page.evaluate((cues) => {
    for (const cue of document.querySelectorAll(cues)) cue.hidden = true;
    for (const a of document.getAnimations()) {
      try {
        a.effect.getComputedTiming().iterations === Infinity
          ? a.cancel()
          : a.finish();
      } catch {
        a.cancel();
      }
    }
  }, CUES);
  await page.waitForTimeout(200);
  const info = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflow:
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
    sections: [
      ...document.querySelectorAll(
        "main section, footer.sweed-common-footer, header.legacy-header__header",
      ),
    ].map((s) => ({
      name: s.id || s.className.split(" ")[0],
      top: Math.round(s.getBoundingClientRect().top + scrollY),
      h: Math.round(s.getBoundingClientRect().height * 10) / 10,
    })),
  }));
  const shot = PNG.sync.read(await page.screenshot({ fullPage: true }));
  await page.close();
  return { ...info, raw, shot, errors };
};
const pad = (png, w, h) => {
  const out = new PNG({ width: w, height: h, fill: true });
  out.data.fill(255);
  PNG.bitblt(png, out, 0, 0, png.width, png.height, 0, 0);
  return out;
};
/* السلايدر المعتمد بينسخ كروته لما يشتغل، فالنص بيتقارن بملف texts نفسه مش بالصفحة بعد التشغيل. */
const lines = (f) =>
  readFileSync(`${REF}/texts/${f}.txt`, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && l !== GONE);
const uncloned = async (browser, url) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  const html = await (await p.goto(url)).text();
  await ctx.close();
  const q = await browser.newPage();
  /* DOMParser بيقرا الصفحة من غير ما يشغل أي سكريبت جواها. */
  await q.evaluate((source) => {
    const page = new DOMParser().parseFromString(source, "text/html");
    for (const script of page.querySelectorAll("script")) script.remove();
    document.replaceChild(
      document.adoptNode(page.documentElement),
      document.documentElement,
    );
  }, html);
  const r = await q.evaluate(
    `(() => { const texts = ${texts}; const main = document.querySelector("main"); return { main: texts(main), drawn: texts(main, "svg title,svg desc"), header: texts(document.querySelector("header")), footer: texts(document.querySelector("footer.sweed-common-footer")) }; })()`,
  );
  await q.close();
  return r;
};
const diffLines = (a, b) => {
  const out = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++)
    if (a[i] !== b[i])
      out.push({ line: i + 1, approved: a[i] ?? null, site: b[i] ?? null });
  return out;
};

const browser = await openBrowser();
const jobs = list.flatMap((p) => [
    { p, text: true },
    ...WIDTHS.map((w) => ({ p, w })),
  ]),
  results = [];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let job; (job = jobs.shift());) {
      const { p } = job,
        name = p.html.replace(/pages\/|\.html/g, "");
      if (job.text) {
        const t = await uncloned(browser, BASE + p.route);
        const same = (x) => x.replace(/© \d{4}/, "© YYYY");
        results.push({
          name,
          route: p.route,
          text: {
            main: [t.main, t.drawn]
              .map((found) =>
                diffLines(withEarly(name, lines(name)), found).filter(
                  (d) => !allowed(d),
                ),
              )
              .sort((a, b) => a.length - b.length)[0],
            header: diffLines(lines("_header"), t.header),
            footer: diffLines(lines("_footer").map(same), t.footer.map(same)),
            count: t.main.length,
          },
        });
        continue;
      }
      const [ref, site] = await Promise.all([
        capture(browser, `${REFBASE}/${p.html}`, job.w),
        capture(browser, BASE + p.route, job.w),
      ]);
      const w = Math.max(ref.shot.width, site.shot.width),
        h = Math.max(ref.shot.height, site.shot.height),
        A = pad(ref.shot, w, h),
        B = pad(site.shot, w, h),
        D = new PNG({ width: w, height: h });
      const changed = pixelmatch(A.data, B.data, D.data, w, h, {
        threshold: 0.1,
      });
      for (const [k, v] of [
        ["approved", A],
        ["site", B],
        ["diff", D],
      ])
        writeFileSync(`${OUT}/${name}-${job.w[0]}-${k}.png`, PNG.sync.write(v));
      results.push({
        name,
        route: p.route,
        width: job.w[0],
        height: [ref.height, site.height],
        sections: [ref.sections.length, site.sections.length],
        moved: ref.sections
          .filter(
            (s, i) =>
              site.sections[i]?.name !== s.name ||
              Math.abs(site.sections[i].h - s.h) > 0.6 ||
              Math.abs(site.sections[i].top - s.top) > 1,
          )
          .map((s, i) => [s, site.sections.find((x) => x.name === s.name)]),
        pixels: +((100 * changed) / (w * h)).toFixed(3),
        overflow: [ref.overflow, site.overflow],
        errors: site.errors,
      });
    }
  }),
);
await browser.close();
closeServer();
results.sort(
  (a, b) => a.name.localeCompare(b.name) || (a.width ?? 0) - (b.width ?? 0),
);
writeFileSync(`${OUT}/report.json`, JSON.stringify(results, null, 1));
let bad = 0;
for (const r of results) {
  if (r.text) {
    const n = r.text.main.length + r.text.header.length + r.text.footer.length;
    if (n) bad++;
    console.log(
      `${n ? "x" : "ok"} ${r.route} نص: ${r.text.count} سطر، فروق ${n}`,
      n
        ? JSON.stringify(
            [...r.text.main, ...r.text.header, ...r.text.footer].slice(0, 6),
          )
        : "",
    );
    continue;
  }
  const ok =
    Math.abs(r.height[0] - r.height[1]) <= 2 &&
    r.sections[0] === r.sections[1] &&
    r.pixels <= 1 &&
    r.overflow[1] <= Math.max(0, r.overflow[0]) &&
    !r.errors.length;
  if (!ok) bad++;
  console.log(
    `${ok ? "ok" : "x"} ${r.route} ${r.width}: طول ${r.height.join("/")} أقسام ${r.sections.join("/")} صورة ${r.pixels}%`,
    r.errors.slice(0, 2).join(" | "),
    r.moved.length ? JSON.stringify(r.moved.slice(0, 4)) : "",
  );
}
process.exit(bad ? 1 : 0);
