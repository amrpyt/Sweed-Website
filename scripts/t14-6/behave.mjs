/*
 * تجربة كل زرار وخانة في الصفحة المعتمدة وفي الموقع، ومقارنة اللي حصل بعد كل دوسة.
 *
 *   node scripts/t14-6/behave.mjs --base http://localhost:3000 /services /offers ...
 */
import {
  REFBASE,
  closeServer,
  holdAuto,
  openBrowser,
  pages,
} from "./reference.mjs";

const at = process.argv.indexOf("--base");
const BASE = at > 0 ? process.argv[at + 1] : "http://localhost:3000";
const wanted = process.argv.slice(2).filter((a) => /^\/(?!\/)/.test(a));
const list = pages.filter((p) => !wanted.length || wanted.includes(p.route));

/* زراير الفيديو وفورم الطلب سلوكهم الحقيقي مختلف عن العرض، وليهم اختبار لوحدهم. */
const CONTROLS =
  "main button, main summary, main input, main select, main a[href^='#']";
const SKIP =
  "[aria-hidden=true] *, [data-vid], [data-vid2], [data-video], .play, [type=submit], [data-send], [name=website]";

/* فورم الحجز خطوات ورا بعض، فبيتجرب بالترتيب زي الزائر: غلط الأول وبعده صح. */
const option = (step, n) => `[data-k=${step}] .kq-o:nth-of-type(${n})`;
const day = (kind, n) => `[data-pickt=${kind}] button:nth-of-type(${n})`;
const FLOWS = {
  "/contact": [
    ["#kNext"],
    [option("need", 1)],
    ["#kNext"],
    ["[data-k=need] .kq-k:nth-of-type(2)"],
    ["#kBack"],
    [option("need", 3)],
    ["#kNext"],
    [option("pain", 5)],
    ["#kNext"],
    ["[name=pain_t]", "الوقت"],
    ["#kNext"],
    [option("sec", 2)],
    [option("stg", 1)],
    [option("goal", 3)],
    ["#kBack"],
    ["#kNext"],
    [option("who", 2)],
    ["#kNext"],
    ["[name=n]", "تجربة"],
    ["[name=m]", "0123"],
    ["#kNext"],
    ["[name=m]", "01012345678"],
    ["#kNext"],
    ["[name=a]", "محل في السادات"],
    ["[name=msg]", "ملاحظة"],
    ["#kNext"],
    ["#kNext"],
    [day("day", 2)],
    ["#kNext"],
    [day("hour", 3)],
    ["#kNext"],
    [day("place", 2)],
    ["#kNext"],
    ["[name=agree]"],
    ["#kBack"],
    ["#kNext"],
  ],
};
const follow = async ([selector, text]) => {
  const node = document.querySelector(selector);
  if (!node) throw new Error(`مش موجود: ${selector}`);
  if (text !== undefined) {
    /* زي الكتابة بالإيد، عشان React يحس بيها. */
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(node),
      "value",
    ).set.call(node, text);
    node.dispatchEvent(new Event("input", { bubbles: true }));
  } else node.click();
  await new Promise((r) => setTimeout(r, 650));
};

const collect = ([controls, skip]) => {
  window.__controls = [...document.querySelectorAll(controls)].filter(
    (node) => !node.matches(skip),
  );
  return window.__controls.map((node) =>
    (
      node.getAttribute("aria-label") ||
      node.textContent ||
      node.name ||
      node.tagName
    )
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 50),
  );
};
const use = (i) => {
  const node = window.__controls[i];
  if (node.disabled) return;
  if (node.tagName === "INPUT" && !["checkbox", "radio"].includes(node.type)) {
    const sample = { range: "70", tel: "01012345678", email: "a@b.co" };
    node.value = sample[node.type] ?? "تجربة";
    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.dispatchEvent(new Event("change", { bubbles: true }));
  } else node.click();
};
/* حالة الصفحة: كل عنصر ظاهر ولا لأ، وكلاساته، وكلامه. الحركة نفسها مش داخلة. */
const state = async () => {
  /* وقت يكفي النزول يبدأ والرد المؤجل يوصل. */
  await new Promise((r) => setTimeout(r, 850));
  let last = -1;
  for (let i = 0; i < 25 && last !== scrollY; i++) {
    last = scrollY;
    await new Promise((r) => setTimeout(r, 110));
  }
  const timed = new Set(
    "in sw anim now done pop lit pre ready reveal__visible".split(" "),
  );
  const rows = [];
  for (const node of document.querySelectorAll("main *")) {
    if (node.closest("svg") && node.tagName !== "svg") continue;
    if (
      node.matches(
        ":has(> [name=website]), [name=website], .kf-ok .tmp, .kf-ok p:has(> .tmp)",
      )
    )
      continue;
    /* العدادات والساعات اللي ماشية لوحدها، رقمها بيختلف بجزء من الثانية. */
    const counting = node.matches(
      "[data-count], .demo-video, .cd b, textarea, .dg-m b, .dg-m span, .mk-h b, .mk-h p span, .fl-m b, .fl-m p",
    );
    const own = [...node.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.data.replace(/\s+/g, " ").trim())
      .join("");
    const names = [...node.classList].filter((n) => !timed.has(n)).sort();
    rows.push(
      [
        node.tagName.toLowerCase(),
        names.join("."),
        node.checkVisibility({ visibilityProperty: true }) ? 1 : 0,
        node.disabled ? "disabled" : "",
        counting ? "" : own,
      ].join("|"),
    );
  }
  return { rows, scroll: Math.round(scrollY) };
};

const browser = await openBrowser();
let failed = 0;
const run = async (p, [width, height]) => {
  const open = async (url) => {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await holdAuto(page);
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(600);
    /* الزرار اللي بينقل لصفحة تانية بيتسجل رايح فين، من غير ما يسيب الصفحة. */
    const went = [];
    await page.route("**/*", (route) => {
      const request = route.request();
      if (!request.isNavigationRequest()) return route.continue();
      went.push(request.url());
      return route.fulfill({ status: 204 });
    });
    return {
      page,
      errors,
      went,
      names: await page.evaluate(collect, [CONTROLS, SKIP]),
    };
  };
  const [ref, site] = await Promise.all([
    open(`${REFBASE}/${p.html}`),
    open(BASE + p.route),
  ]);
  const found = [];
  /* لينك #contact بقى صفحة حقيقية، فمش موجود في القايمتين. */
  const keep = (own, other) =>
    own.page.evaluate((names) => {
      window.__controls = window.__controls.filter(
        (node) =>
          node.tagName !== "A" ||
          names.includes(node.textContent.replace(/\s+/g, " ").trim()),
      );
      return window.__controls.map((node) =>
        (node.getAttribute("aria-label") || node.textContent || node.tagName)
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 50),
      );
    }, other);
  const before = [ref.names, site.names];
  ref.names = await keep(ref, before[1]);
  site.names = await keep(site, before[0]);
  if (ref.names.join("\n") !== site.names.join("\n"))
    found.push({
      control: "قايمة الزراير نفسها",
      approved: ref.names.filter((n) => !site.names.includes(n)),
      site: site.names.filter((n) => !ref.names.includes(n)),
      counts: [ref.names.length, site.names.length],
    });
  await ref.page.waitForTimeout(1500);
  const flow = FLOWS[p.route];
  if (flow) ref.names = site.names = flow.map((step) => step.join(" "));
  const total = Math.min(ref.names.length, site.names.length);
  for (let i = 0; i < total; i++) {
    const [a, b] = await Promise.all(
      [ref, site].map(async ({ page }) => {
        if (flow) await page.evaluate(follow, flow[i]);
        else await page.evaluate(use, i);
        return page.evaluate(state);
      }),
    );
    const lines = [];
    for (let j = 0; j < Math.max(a.rows.length, b.rows.length); j++)
      if (a.rows[j] !== b.rows[j])
        lines.push({ approved: a.rows[j], site: b.rows[j] });
    /* زرار الحجز في العرض بينزل لآخر الصفحة، وفي الموقع بيفتح صفحة الحجز. */
    if (site.went.length) {
      const [to] = site.went.splice(0);
      if (new URL(to).pathname === "/contact") {
        await ref.page.evaluate(
          (y) => scrollTo({ top: y, behavior: "instant" }),
          b.scroll,
        );
        continue;
      }
      found.push({ control: ref.names[i], went: to });
    }
    const moved = Math.abs(a.scroll - b.scroll) > 3;
    if (lines.length || moved)
      found.push({
        control: `${i + 1} ${ref.names[i]}`,
        scroll: moved ? [a.scroll, b.scroll] : undefined,
        count: lines.length,
        sample: lines.slice(0, 2),
      });
  }
  await Promise.all([ref.page.close(), site.page.close()]);
  if (found.length || site.errors.length) failed++;
  console.log(
    found.length ? "x" : "ok",
    p.route,
    width,
    `${total} زرار وخانة، فروق ${found.length}`,
    site.errors.length ? site.errors.slice(0, 3) : "",
  );
  for (const item of found.slice(0, 6))
    console.log("   ", JSON.stringify(item));
};
const jobs = list.flatMap((p) => [
  [p, [390, 844]],
  [p, [1440, 900]],
]);
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let job; (job = jobs.shift());) await run(...job);
  }),
);
await browser.close();
closeServer();
process.exit(failed ? 1 : 0);
