import { wrongAccess } from "../access";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { createHmac, randomUUID } from "node:crypto";
import sharp from "sharp";

test.describe.configure({ mode: "serial" });

const BACKEND = "http://localhost:3210";
const PASSWORD = "correct-horse-battery";
const shots = process.env.ADMIN_SHOTS;

function totp(secret: string) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = [...secret].map((c) => alphabet.indexOf(c).toString(2).padStart(5, "0")).join("");
  const key = Buffer.from(bits.match(/.{8}/g)!.map((byte) => parseInt(byte, 2)));
  const counter = Buffer.alloc(8);
  counter.writeUInt32BE(Math.floor(Date.now() / 30_000), 4);
  const mac = createHmac("sha1", key).update(counter).digest();
  return String((mac.readUInt32BE(mac[19]! & 15) & 0x7fffffff) % 1_000_000).padStart(6, "0");
}

async function shot(page: Page, name: string) {
  if (!shots) return;
  await page.screenshot({ path: `${shots}/${name}-1280.png`, fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth), name).toBeLessThanOrEqual(390);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${shots}/${name}-390.png`, fullPage: true });
  await page.setViewportSize({ width: 1280, height: 720 });
}

const signIn = async (page: Page, email: string, password = PASSWORD) => {
  await page.goto("/admin/login");
  await page.getByLabel("البريد").fill(email);
  await page.getByLabel("كلمة السر").fill(password);
  await page.getByRole("button", { name: "دخول" }).click();
};

/** من لينك الدعوة لحد الدخول، وبيرجع مفتاح تطبيق الأكواد. */
async function openAccount(page: Page, link: string, email: string) {
  await page.goto(link);
  await shot(page, "invite");
  await page.getByLabel("كلمة سر جديدة").fill(PASSWORD);
  await page.getByLabel("اكتبها تاني").fill(PASSWORD);
  await page.getByRole("button", { name: "افتح الحساب" }).click();
  await page.waitForURL("**/admin/login");
  await shot(page, "login");
  await signIn(page, email);
  await page.waitForURL("**/admin/setup");
  await page.goto("/admin/requests");
  await page.waitForURL("**/admin/setup");
  await page.getByLabel("كلمة السر").fill(PASSWORD);
  await page.getByRole("button", { name: "ابدأ" }).click();
  const secret = await page.locator(".ad-steps code").innerText();
  await expect(page.locator(".ad-qr")).toHaveJSProperty("complete", true);
  await shot(page, "setup");
  await page.getByLabel("الكود من تطبيق الأكواد").fill(totp(secret));
  await page.getByRole("button", { name: "فعل الحساب" }).click();
  await page.waitForURL(/\/admin(\/requests|\/content)?$/);
  return secret;
}

const send = (page: Page, request: object = {}, outer: object = {}, headers: Record<string, string> = {}) =>
  page.request.post("/api/requests", {
    headers: { origin: "http://localhost:3120", ...headers },
    data: {
      request: { form: "offer", o: "باقة الأساس", n: "عميل تجربة", t: "01000000000", page: "/offers", key: randomUUID(), ...request },
      website: "",
      elapsed: 9_000,
      ...outer,
    },
  });

let ownerPage: Page;
let secret: string;
let number: string;
let editorPage: Page;

let visitors = 0;
const freshPage = async (browser: Browser) =>
  (
    await browser.newContext({
      baseURL: "http://localhost:3120",
      extraHTTPHeaders: { "x-forwarded-for": `198.51.100.${++visitors}` },
    })
  ).newPage();

test("الطلب بيتسجل، والمكرر بيرجع نفس الرقم، والغلط بيترفض", async ({ page }) => {
  const key = randomUUID();
  const first = await send(page, { key, n: "=HYPERLINK(1)<b>عميل</b>", t: "٠١٠ ٠٠٠٠ ٠٠٠٠" });
  expect(first.status()).toBe(201);
  ({ number } = (await first.json()) as { number: string });
  expect(await (await send(page, { key })).json()).toEqual({ ok: true, number });
  expect((await send(page, { t: "123" })).status()).toBe(422);
  expect((await send(page, {}, { website: "x" })).status()).toBe(400);
  expect((await send(page, {}, { elapsed: 100 })).status()).toBe(400);
  expect((await send(page, {}, {}, { origin: "https://evil.test" })).status()).toBe(403);
  expect((await send(page, { n: "س".repeat(20_000) })).status()).toBe(413);
});

test("المالك بيفتح حسابه بالدعوة والخطوتين، ومفيش خطأ من سياسة الأمان", async ({ browser }) => {
  ownerPage = await freshPage(browser);
  const problems: string[] = [];
  ownerPage.on("console", (message) => message.type() === "error" && problems.push(`${message.text()} ${message.location().url}`));
  await ownerPage.goto("/admin/requests");
  await ownerPage.waitForURL("**/admin/login");
  const made = await ownerPage.request.post(`${BACKEND}/api/action`, {
    data: { path: "test:staff:firstOwner", args: { email: "owner@sweed.test", name: "مالك تجربة" } },
  });
  secret = await openAccount(ownerPage, ((await made.json()) as { value: string }).value, "owner@sweed.test");
  await expect(ownerPage.getByRole("heading", { name: "حالة الموقع" })).toBeVisible();
  await shot(ownerPage, "home");
  expect(problems).toEqual([]);
  const policy = (await ownerPage.request.get("/admin")).headers()["content-security-policy"]!;
  expect(policy).toMatch(/script-src 'nonce-[^']+' 'strict-dynamic'/);
});

test("البحث والحالة والملاحظة والملف", async () => {
  await ownerPage.goto("/admin/requests");
  await shot(ownerPage, "requests");
  await ownerPage.getByLabel("بحث").fill("01000000000");
  await ownerPage.getByRole("button", { name: "اعرض" }).click();
  await ownerPage.getByRole("link", { name: number }).click();
  await expect(ownerPage.getByRole("heading", { level: 1 })).toHaveText("=HYPERLINK(1)<b>عميل</b>");
  await ownerPage.getByLabel("الحالة").selectOption("contacted");
  await ownerPage.getByLabel("ملاحظة للفريق").fill("اتكلمنا معاه");
  await ownerPage.getByRole("button", { name: "احفظ" }).click();
  await expect(ownerPage.getByText("اتحفظ")).toBeVisible();
  await ownerPage.reload();
  await expect(ownerPage.getByLabel("الحالة")).toHaveValue("contacted");
  await expect(ownerPage.getByLabel("ملاحظة للفريق")).toHaveValue("اتكلمنا معاه");
  await shot(ownerPage, "request");

  await ownerPage.goto("/admin/requests?status=new");
  await expect(ownerPage.getByText("مفيش طلبات بالبحث ده.")).toBeVisible();
  await ownerPage.goto("/admin/requests");
  const download = ownerPage.waitForEvent("download");
  await ownerPage.getByRole("link", { name: "نزل ملف Excel" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("sweed-requests.xlsx");
  if (shots) await file.saveAs(`${shots}/requests.xlsx`);
});

test("الإحصائيات: الطلبات الحقيقية بس، والفاضي بيتقال، والملف بينزل", async () => {
  await ownerPage.goto("/admin/stats");
  await expect(ownerPage.getByText("مفيش طلبات حقيقية في المدة دي")).toBeVisible();
  await expect(ownerPage.getByText("طلبات التجربة في المدة دي 1")).toBeVisible();
  await shot(ownerPage, "stats-empty");

  const needs = ["تأسيس براند وهوية", "إدارة إعلانات", "تسويق رقمي", "استشارة"];
  const pages = ["/services/branding", "/services/advertising", "/", "/portfolio", "/articles/ads-without-return"];
  const requests = Array.from({ length: 46 }, (_, i) => ({
    _id: `r${i}`,
    _creationTime: Date.now() - ((i * i) % 88) * 86_400_000,
    ...(i % 3
      ? { form: "booking", page: "/contact", source: pages[(i + (i >> 2)) % 5], need: { value: "x", shown: needs[(i + (i >> 3)) % 4] } }
      : { form: "offer", page: "/offers", offer: ["باقة الأساس", "باقة على مقاسك"][i % 2] }),
    ...(i % 4 === 0 ? { utm: { source: ["facebook", "google"][(i / 4) % 2], campaign: "تجربة يناير" } } : {}),
    ...(i % 15 === 1 ? { qr: "office-sadat" } : {}),
    name: "عميل تجربة",
    phone: "+201000000000",
    number: `SW-270101-T${i}`,
    idempotencyKey: `stats-${i}`,
    status: ["new", "contacted", "scheduled", "done", "closed"][(i + (i >> 3)) % 5],
    staffNote: "",
    isTest: false,
    searchText: "",
    updatedAt: Date.now(),
  }));
  const seeded = await ownerPage.request.post(`${BACKEND}/api/mutation`, {
    data: { path: "test:backup:putRows", args: { table: "requests", rows: JSON.stringify(requests) } },
  });
  expect(seeded.ok()).toBe(true);

  await ownerPage.reload();
  await expect(ownerPage.locator(".ad-figure b")).toHaveText("46");
  const card = (name: string) => ownerPage.locator(".ad-card", { has: ownerPage.getByRole("heading", { name, exact: true }) });
  await expect(card("أكواد QR")).toContainText("office-sadat");
  await expect(card("الصفحات اللي جابت طلبات")).toContainText("الرئيسية");
  await expect(card("الزوار")).toContainText("Clarity لسه مش موصول");
  await shot(ownerPage, "stats");

  /* المقالات: من غير قراءات بيتقال، وبعدها الأرقام بتتجمع لكل مقال. */
  await expect(card("المقالات")).toContainText("مفيش قراءات متسجلة");
  const reads = ["ads-without-return", "five-brand-decisions"].flatMap((slug, i) =>
    [0, 1].map((back) => ({
      _id: `a${i}${back}`,
      _creationTime: Date.now(),
      slug,
      day: new Date(Date.now() - (back + 1) * 86_400_000).toISOString().slice(0, 10),
      reads: 20 - i * 10,
      finished: 5,
      booking: 2,
      whatsapp: 1,
      requests: i,
    })),
  );
  await ownerPage.request.post(`${BACKEND}/api/mutation`, {
    data: { path: "test:backup:putRows", args: { table: "articleReads", rows: JSON.stringify(reads) } },
  });
  await ownerPage.reload();
  await expect(card("المقالات").locator("tbody tr").first()).toHaveText(/إعلاناتك مش بتبيع؟.*40.*25%.*4.*2.*0/);
  await expect(card("المقالات").locator("tbody tr")).toHaveCount(6);
  await shot(ownerPage, "stats-articles");

  const download = ownerPage.waitForEvent("download");
  await ownerPage.getByRole("link", { name: "نزل ملف Excel" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("sweed-stats.xlsx");
  if (shots) await file.saveAs(`${shots}/stats.xlsx`);

  await ownerPage.getByLabel("من يوم").fill("2020-01-01");
  await ownerPage.getByLabel("لحد يوم").fill("2020-01-31");
  await ownerPage.getByRole("button", { name: "اعرض" }).click();
  await expect(ownerPage.getByText("مفيش طلبات حقيقية في المدة دي")).toBeVisible();
});

test("فحص الصحة بيقول سليم من غير أي تفاصيل", async ({ request }) => {
  expect(await (await request.get("/api/health")).json()).toEqual({ ok: true });
});

test("السي ار ام بيدخل برمزه بس، وبيشوف الحالة من غير اسم ولا رقم", async ({ request }) => {
  const as = (token: string) => ({ headers: { authorization: `Bearer ${token}` } });
  const right = as("crm-token-0123456789-0123456789-01");
  for (const path of ["/api/crm/services", "/api/crm/slots", `/api/crm/requests/${number}`]) {
    expect((await request.get(path)).status(), path).toBe(401);
    expect((await request.get(path, as("guess"))).status(), path).toBe(401);
    expect((await request.get(path, right)).status(), path).toBe(200);
  }
  const seen = (await (await request.get(`/api/crm/requests/${number}`, right)).json()) as object;
  expect(Object.keys(seen).sort()).toEqual(["appointment", "number", "status", "test", "updatedAt"]);
  const change = (data: object) => request.patch(`/api/crm/requests/${number}`, { ...right, data });
  expect((await change({ status: "done", name: "x" })).status()).toBe(422);
  expect((await change({ status: "scheduled" })).status()).toBe(200);
  expect(await (await request.get(`/api/crm/requests/${number}`, right)).json()).toMatchObject({ status: "scheduled" });
  expect((await request.get("/api/crm/requests/SW-270101-AAAA", right)).status()).toBe(404);
});

test("محاكي واتساب بيمشي الرحلة كاملة من غير ما رسالة تطلع", async () => {
  await ownerPage.goto("/admin/whatsapp");
  await ownerPage.getByRole("link", { name: "جرب المساعد" }).click();
  const press = (name: string) => ownerPage.getByRole("button", { name }).click();
  const write = async (text: string) => {
    await ownerPage.getByLabel("اكتب زي العميل").fill(text);
    await ownerPage.getByRole("button", { name: "ابعت", exact: true }).click();
  };
  await write("سلام");
  await shot(ownerPage, "whatsapp-start");
  for (const name of ["بصرف على إعلانات", "شركة أو فريلانسر", "مطعم أو كافيه"]) await press(name);
  for (const row of [0, 0, 0, 0]) await ownerPage.locator(".ad-card > .ad-buttons button").nth(row).click();
  await write("كريم");
  await ownerPage.locator(".ad-card > .ad-buttons button").first().click();
  await expect(ownerPage.locator(".ad-chat")).toContainText("تمام يا كريم");
  await expect(ownerPage.locator(".ad-summary")).toContainText("الاسم: كريم");
  await shot(ownerPage, "whatsapp-end");
});

test("المحرر ما بيشوفش الطلبات حتى لو كتب العنوان بإيده", async ({ browser }) => {
  await ownerPage.goto("/admin/staff");
  await ownerPage.getByLabel("الاسم").fill("محرر تجربة");
  await ownerPage.getByLabel("البريد").fill("editor@sweed.test");
  const invite = ownerPage.locator(".ad-card", { has: ownerPage.getByRole("heading", { name: "ادعي شخص" }) });
  await invite.getByLabel("الدور").selectOption("editor");
  await invite.getByRole("button").click();
  await expect(invite.getByText("اكتب كود جديد")).toBeVisible();
  await invite.getByLabel("الاسم").fill("محرر تجربة");
  await invite.getByLabel("البريد").fill("editor@sweed.test");
  await invite.getByLabel("الدور").selectOption("editor");
  await invite.getByLabel("كود من تطبيق الأكواد").fill(totp(secret));
  await invite.getByRole("button").click();
  const link = await invite.getByLabel("لينك الدعوة").inputValue();
  await ownerPage.reload();
  await shot(ownerPage, "staff");

  const editor = await freshPage(browser);
  await openAccount(editor, link, "editor@sweed.test");
  await editor.goto("/admin/requests");
  await expect(editor.getByRole("heading", { level: 1 })).toHaveText("المحتوى");
  await editor.goto(`/admin/requests/${number}`);
  await expect(editor.getByRole("heading", { level: 1 })).toHaveText("المحتوى");
  expect((await editor.request.get("/api/admin/requests")).status()).toBe(403);
  expect((await editor.request.get("/api/admin/stats")).status()).toBe(403);
  await editor.goto("/admin/stats");
  await expect(editor.getByRole("heading", { level: 1 })).toHaveText("المحتوى");
  editorPage = editor;
});

test("تعديل كلمة وصورة: مسودة، معاينة، نشر، ورجوع للأصلي", async ({ browser }) => {
  const visitor = await freshPage(browser);
  const heading = (page: Page) => page.locator("h1").first();
  const title = "عنوان من اللوحة";
  await editorPage.goto("/admin/content");
  await shot(editorPage, "content");
  await editorPage.getByRole("link", { name: "الرئيسية", exact: true }).click();
  await editorPage.getByLabel("دور على كلمة في الصفحة").fill("نصنع العلامات");
  await editorPage.getByLabel("العنوان", { exact: true }).fill("");
  await editorPage.getByRole("button", { name: "احفظ مسودة" }).click();
  await expect(editorPage.getByText("ما ينفعش تفضل فاضية")).toBeVisible();
  await editorPage.locator('[id="f:hero.title"]').fill(title);

  /* ملف svg متسمي jpg بيترفض، والصورة الحقيقية بتتقص على مقاس مكانها. */
  const picture = editorPage.locator('[id="f:hero.image.file"]');
  await picture.setInputFiles({ name: "x.jpg", mimeType: "image/jpeg", buffer: Buffer.from("<svg onload=alert(1)>") });
  await expect(editorPage.getByText("النوع ده مش مقبول")).toBeVisible();
  const photo = await sharp({ create: { width: 3000, height: 3000, channels: 3, background: "#1f6f5c" } }).jpeg().toBuffer();
  await picture.setInputFiles({ name: "photo.jpg", mimeType: "image/jpeg", buffer: photo });
  await expect(editorPage.locator('.ad-field:has([id="f:hero.image.file"]) img')).toHaveAttribute("src", /^\/media\/[a-z0-9]{32}\.webp$/);
  await editorPage.getByRole("button", { name: "احفظ مسودة" }).click();
  await expect(editorPage.getByText("المسودة اتحفظت")).toBeVisible();
  await shot(editorPage, "editor");

  await visitor.goto("/");
  await expect(heading(visitor)).toContainText("نصنع العلامات");
  expect((await visitor.request.get("/api/admin/preview?piece=pages/home", { maxRedirects: 0 })).status()).toBe(403);
  const preview = await editorPage.context().newPage();
  await preview.goto("/api/admin/preview?piece=pages%2Fhome");
  await expect(heading(preview)).toContainText(title);
  await expect(preview.getByText("معاينة قبل النشر")).toBeVisible();
  await shot(preview, "preview");
  await preview.getByRole("link", { name: "اقفل المعاينة" }).click();
  await preview.goto("/");
  await expect(heading(preview)).toContainText("نصنع العلامات");

  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("اتنشر على الموقع.")).toBeVisible();
  await visitor.reload();
  await expect(heading(visitor)).toContainText(title);
  const shown = visitor.locator('img[srcset*="media"]').first();
  await expect(shown).toHaveJSProperty("complete", true);
  expect(await shown.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(100);
  await shot(visitor, "published");

  await editorPage.reload();
  await shot(editorPage, "versions");
  const original = editorPage.getByRole("listitem").filter({ hasText: "الكلام الأصلي" });
  await original.getByRole("button").click();
  await original.getByRole("button", { name: "متأكد، رجعها" }).click();
  await expect(editorPage.getByText("رجوع للأصلي")).toBeVisible();
  await visitor.reload();
  await expect(heading(visitor)).toContainText("نصنع العلامات");
  await visitor.context().close();
});

test("خدمة جديدة: إضافة، معاينة، نشر، طلب باسمها، إخفاء، ورجوع", async ({ browser }) => {
  /* رحلة طويلة: بتملا كل السكاشن وبترفع ست صور. */
  test.setTimeout(150_000);
  const visitor = await freshPage(browser);
  const name = "خدمة تجربة";
  const route = "/services/test-service";
  const box = (path: string) => editorPage.locator(`[id="f:${path}"]`);
  const open = (section: string) => editorPage.locator("summary", { hasText: section }).click();
  expect((await visitor.goto(route))!.status()).toBe(404);
  await expect(visitor.locator("h1")).toContainText("مش هنا");
  await shot(visitor, "service-missing");

  await editorPage.goto("/admin/content");
  await editorPage.getByRole("link", { name: "خدمة جديدة", exact: true }).click();
  await editorPage.getByLabel("اسم الخدمة").fill(name);
  await editorPage.getByLabel("لينك الصفحة بالإنجليزي").fill("branding");
  await editorPage.getByRole("button", { name: "ابدأ الخدمة" }).click();
  await expect(editorPage.getByText("اللينك ده بتاع صفحة موجودة")).toBeVisible();
  await shot(editorPage, "service-new");
  await editorPage.getByLabel("اسم الخدمة").fill(name);
  await editorPage.getByLabel("لينك الصفحة بالإنجليزي").fill("test-service");
  await editorPage.getByRole("button", { name: "ابدأ الخدمة" }).click();
  await editorPage.waitForURL("**/admin/content/services/test-service");
  await expect(editorPage.getByText("لسه ما اتنشرتش")).toBeVisible();

  /* الناقص بيوقف النشر ويقول مكانه. */
  await box("title").fill("عنوان تجربة");
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("في حاجات ناقصة قبل النشر")).toBeVisible();
  await expect(box("text")).toBeFocused();

  const photo = (name: string) =>
    sharp(`public/approved/images/${name}.webp`).resize(1400, 1200).jpeg().toBuffer();
  const upload = async (path: string, name: string) => {
    await box(path).setInputFiles({ name: "photo.jpg", mimeType: "image/jpeg", buffer: await photo(name) });
    await expect(editorPage.locator(".ad-image", { has: box(path) }).locator("img")).toBeVisible();
  };
  await box("highlight").fill("بالجزء الملون");
  await box("text").fill("وصف تجربة للخدمة عشان نشوف شكل الصفحة، مش كلام حقيقي.");
  await upload("image", "service-consulting-01");
  await box("icon").selectOption("gear");
  await open("الخدمات اللي جواها");
  for (const i of [0, 1, 2]) {
    await box(`parts.${i}.title`).fill(`جزء تجربة ${i + 1}`);
    await box(`parts.${i}.items`).fill("بند أول\nبند تاني\nبند تالت\nبند رابع");
  }
  await open("المشاكل اللي بتحلها");
  await box("problems").fill("مشكلة تجربة أولى\nمشكلة تجربة تانية\nمشكلة تجربة تالتة");
  await open("جملة على صورة");
  await box("band.text").fill("جملة تجربة على صورة");
  await upload("band.image", "service-consulting-02");
  await open("صور من الشغل");
  for (const i of [0, 1, 2, 3]) {
    await upload(`works.${i}.image`, `service-consulting-0${i + 3}`);
    await box(`works.${i}.caption`).fill(`صورة تجربة ${i + 1}`);
  }
  await open("الأسئلة");
  await box("questions.0.title").fill("سؤال تجربة؟");
  await box("questions.0.text").fill("إجابة تجربة.");
  await editorPage.getByRole("button", { name: "احفظ مسودة" }).click();
  await expect(editorPage.getByText("المسودة اتحفظت")).toBeVisible();
  await editorPage.evaluate(() => scrollTo(0, 0));
  await shot(editorPage, "service-editor");

  /* قبل النشر: المحرر بس شايفها. */
  expect((await visitor.goto(route))!.status()).toBe(404);
  const preview = await editorPage.context().newPage();
  await preview.goto("/api/admin/preview?piece=services%2Ftest-service");
  await expect(preview.locator("h1")).toContainText("عنوان تجربة");
  await expect(preview.getByText("معاينة قبل النشر")).toBeVisible();
  await preview.goto("/api/admin/preview?off=1");
  await preview.close();

  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("اتنشر على الموقع.")).toBeVisible();
  await expect(editorPage.getByText("ظاهرة على الموقع.")).toBeVisible();

  const problems: string[] = [];
  visitor.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  const answer = await visitor.goto(route);
  expect(answer!.status()).toBe(200);
  expect(answer!.headers()["x-robots-tag"]).toContain("noindex");
  await expect(visitor).toHaveTitle(`${name}، سويد`);
  await expect(visitor.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${route}$`));
  await expect(visitor.locator("main > section")).toHaveCount(6);
  await expect(visitor.locator(".tmp")).toHaveCount(0);
  await shot(visitor, "service-page");
  await visitor.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1280]) {
    await visitor.setViewportSize({ width, height: 900 });
    await visitor.reload();
    await visitor.waitForTimeout(700);
    expect(await wrongAccess(visitor)).toEqual([]);
    expect(await visitor.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
  await visitor.emulateMedia({ reducedMotion: null });
  await visitor.goto("/services");
  await expect(visitor.locator("#svc-test-service")).toContainText(name);
  await expect(visitor.locator(`footer a[href="${route}"]`)).toHaveText(name);
  await shot(visitor, "service-list");
  expect(await (await visitor.request.get("/sitemap.xml")).text()).toContain(route);

  await visitor.goto(route);
  await visitor.locator("#service-hero .btn-primary").click();
  await visitor.waitForURL("**/contact?service=test-service");
  const option = visitor.getByRole("button", { name, exact: true });
  await expect(option).toHaveAttribute("aria-pressed", "true");
  await visitor.locator("#booking").scrollIntoViewIfNeeded();
  await shot(visitor, "service-booking");
  expect(problems).toEqual([]);

  const day = new Date(Date.now() + 3 * 864e5);
  if (day.getUTCDay() === 5) day.setUTCDate(day.getUTCDate() + 1);
  const booking = (shown: string) => ({
    form: "booking",
    o: undefined,
    t: undefined,
    need: { shown },
    pain: { shown: "المبيعات" },
    sec: { shown: "شركة خدمات" },
    stg: { shown: "لسه بيجهز أو فكرة" },
    goal: { shown: "لسه ما حددتش" },
    who: { shown: "أنا" },
    m: "01000000001",
    a: "نشاط تجربة",
    day: day.toISOString().slice(0, 10),
    hour: "2:00 م",
    place: "زووم",
    agree: true,
    page: "/contact",
    source: route,
  });
  expect((await send(visitor, booking("خدمة مش موجودة"))).status()).toBe(422);
  const sent = await send(visitor, booking(name));
  expect(sent.status()).toBe(201);
  const asked = ((await sent.json()) as { number: string }).number;
  await ownerPage.goto("/admin/requests");
  await ownerPage.getByLabel("الخدمة").selectOption(name);
  await ownerPage.getByRole("button", { name: "اعرض" }).click();
  await expect(ownerPage.locator("tbody tr")).toHaveCount(1);
  await shot(ownerPage, "service-requests");
  await ownerPage.getByRole("link", { name: asked }).click();
  await expect(ownerPage.getByText(name, { exact: true })).toBeVisible();

  /* إخفاء ورجوع. */
  await editorPage.getByRole("button", { name: "اخفيها من الموقع" }).click();
  await editorPage.getByRole("button", { name: "متأكد، اخفيها" }).click();
  await expect(editorPage.getByText("مخفية من الموقع.")).toBeVisible();
  expect((await visitor.goto(route))!.status()).toBe(404);
  await visitor.goto("/services");
  await expect(visitor.locator("#svc-test-service")).toHaveCount(0);
  await expect(visitor.locator(".vx")).toHaveCount(8);
  await editorPage.goto("/admin/content");
  await shot(editorPage, "service-added");
  await editorPage.getByRole("link", { name, exact: true }).click();
  await expect(editorPage.getByText("الكلام الأصلي")).toHaveCount(0);
  await editorPage.getByRole("button", { name: "رجعها للموقع" }).click();
  await expect(editorPage.getByText("ظاهرة على الموقع.")).toBeVisible();
  expect((await visitor.goto(route))!.status()).toBe(200);
  await visitor.context().close();
});

test("مقال جديد: إضافة، نص بكل الأنواع، معاينة، نشر، إخفاء، ورجوع لنسخة", async ({ browser }) => {
  test.setTimeout(150_000);
  const visitor = await freshPage(browser);
  const title = "مقال تجربة";
  const route = "/articles/test-article";
  const box = (path: string) => editorPage.locator(`[id="f:${path}"]`);
  const open = (section: string) => editorPage.locator("summary", { hasText: section }).click();
  const details = "sections.0.details";
  const part = (i: number, key: string) => box(`${details}:${i}:${key}`);
  const add = async (kind: string) => {
    await box(details).selectOption(kind);
    await editorPage.locator(".ad-blocks", { has: box(details) }).getByRole("button", { name: "ضيفها" }).click();
  };
  const upload = async (target: ReturnType<typeof box>, name: string) => {
    const buffer = await sharp(`public/approved/images/${name}.webp`).resize(1400, 1200).jpeg().toBuffer();
    await target.setInputFiles({ name: "photo.jpg", mimeType: "image/jpeg", buffer });
    await expect(editorPage.locator(".ad-image", { has: target }).locator("img")).toBeVisible();
  };
  expect((await visitor.goto(route))!.status()).toBe(404);
  await expect(visitor.locator("h1")).toContainText("مش هنا");

  await editorPage.goto("/admin/content");
  await editorPage.getByRole("link", { name: "مقال جديد", exact: true }).click();
  await editorPage.getByLabel("عنوان المقال").fill(title);
  await editorPage.getByLabel("لينك الصفحة بالإنجليزي").fill("ads-without-return");
  await editorPage.getByRole("button", { name: "ابدأ المقال" }).click();
  await expect(editorPage.getByText("اللينك ده بتاع مقال موجود")).toBeVisible();
  await shot(editorPage, "article-new");
  await editorPage.getByLabel("عنوان المقال").fill(title);
  await editorPage.getByLabel("لينك الصفحة بالإنجليزي").fill("test-article");
  await editorPage.getByRole("button", { name: "ابدأ المقال" }).click();
  await editorPage.waitForURL("**/admin/content/articles/test-article");
  await expect(editorPage.getByText("لسه ما اتنشرش")).toBeVisible();

  await box("highlight").fill("بالجزء الملون");
  await box("topic").selectOption("mkt");
  await box("problem").fill("مشكلة تجربة");
  await upload(box("image"), "home-16");
  /* الناقص بيوقف النشر ويقول مكانه. */
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("في حاجات ناقصة قبل النشر")).toBeVisible();
  await expect(box("text")).toBeFocused();
  await box("text").fill("سطر تجربة تحت العنوان، مش كلام حقيقي.");

  await expect(editorPage.locator("summary", { hasText: "الجزء رقم 2" })).toHaveCount(0);
  await open("الجزء رقم 1");
  await box("sections.0.title").fill("جزء تجربة");
  await expect(editorPage.locator("summary", { hasText: "الجزء رقم 2" })).toBeVisible();
  await box("sections.0.summary").fill("مختصر تجربة للجزء الأول.");
  await add("quote");
  await part(0, "text").fill("جملة تجربة مميزة");
  await add("p");
  await part(1, "text").fill("فقرة تجربة أولى.\nفقرة تجربة تانية.");
  await editorPage.getByRole("button", { name: "طلع الحتة رقم 2، فقرة لفوق" }).click();
  await expect(part(0, "text")).toHaveValue(/فقرة تجربة أولى/);
  await add("points");
  await part(2, "text").fill("نقطة أولى\nنقطة تانية");
  await add("steps");
  await part(3, "text").fill("خطوة أولى\nخطوة تانية");
  await add("note");
  await part(4, "title").fill("ملحوظة تجربة");
  await part(4, "text").fill("كلام الملحوظة.");
  await add("table");
  await part(5, "text").fill("البند | القيمة\nأول | 1\nتاني | 2");
  await add("image");
  await upload(part(6, "image"), "home-18");
  await add("cases");
  await part(7, "text").fill("مثال أول | شرح المثال الأول\nمثال تاني | شرح المثال التاني");
  await add("links");
  await part(8, "title").fill("مصادر تجربة");
  await part(8, "text").fill("مصدر | http://example.com");
  await add("video");
  await editorPage.getByRole("button", { name: "شيل الحتة رقم 10، فيديو" }).click();
  await open("الخلاصة");
  await box("conclusion").fill("خلاصة تجربة.");
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("لينك بيبدأ بـ https وبينهم", { exact: false })).toBeVisible();
  await part(8, "text").fill("مصدر | https://example.com/");
  await editorPage.getByRole("button", { name: "احفظ مسودة" }).click();
  await expect(editorPage.getByText("المسودة اتحفظت")).toBeVisible();
  await editorPage.evaluate(() => scrollTo(0, 0));
  await shot(editorPage, "article-editor");

  expect((await visitor.goto(route))!.status()).toBe(404);
  const preview = await editorPage.context().newPage();
  await preview.goto("/api/admin/preview?piece=articles%2Ftest-article");
  await expect(preview.locator("h1")).toContainText(title);
  await preview.goto("/api/admin/preview?off=1");
  await preview.close();

  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("اتنشر على الموقع.")).toBeVisible();
  await expect(editorPage.getByText("ظاهر على الموقع.")).toBeVisible();

  const problems: string[] = [];
  visitor.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  expect((await visitor.goto(route))!.status()).toBe(200);
  await expect(visitor).toHaveTitle(`${title} بالجزء الملون، سويد`);
  await expect(visitor.locator(".tmp").filter({ hasText: "لسه هيتكتب" })).toHaveCount(0);
  await expect(visitor.locator("#part-1 table td")).toHaveCount(4);
  await expect(visitor.locator("#part-1 .x").first()).toBeHidden();
  await visitor.locator('[data-m="full"]').click();
  await expect(visitor.locator("#part-1 .x").first()).toBeVisible();
  await expect(visitor.locator('#related-service a[href="/services/digital-marketing"]')).toBeVisible();
  await shot(visitor, "article-page");
  await visitor.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1280]) {
    await visitor.setViewportSize({ width, height: 900 });
    await visitor.reload();
    await visitor.waitForTimeout(700);
    expect(await wrongAccess(visitor)).toEqual([]);
    expect(await visitor.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
  await visitor.emulateMedia({ reducedMotion: null });
  await visitor.goto("/articles");
  await expect(visitor.locator(`#artGrid a[href="${route}"]`)).toContainText(title);
  await expect(visitor.locator(`#by-problem [data-h="${route}"]`)).toHaveText("مشكلة تجربة");
  await shot(visitor, "article-list");
  await visitor.goto("/");
  await expect(visitor.getByTestId("home-latest-article").first()).toContainText(title);
  await expect(visitor.getByTestId("home-latest-article").first()).toHaveAttribute("aria-label", /^1 من 6/);
  expect(await (await visitor.request.get("/sitemap.xml")).text()).toContain(route);
  expect(problems).toEqual([]);

  /* تعديل ونشر، وبعده رجوع لأول نسخة. */
  await box("text").fill("سطر متعدل.");
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("اتنشر على الموقع.")).toBeVisible();
  await visitor.goto(route);
  await expect(visitor.locator("#article-hero p")).toHaveText("سطر متعدل.");
  await editorPage.reload();
  await editorPage.getByRole("button", { name: "رجع النسخة دي" }).click();
  await editorPage.getByRole("button", { name: "متأكد، رجعها" }).click();
  await expect(editorPage.getByText("رجوع لنسخة 1")).toBeVisible();
  await visitor.goto(route);
  await expect(visitor.locator("#article-hero p")).toContainText("سطر تجربة");

  await editorPage.reload();
  await editorPage.getByRole("button", { name: "اخفيه من الموقع" }).click();
  await editorPage.getByRole("button", { name: "متأكد، اخفيه" }).click();
  await expect(editorPage.getByText("مخفي من الموقع.")).toBeVisible();
  expect((await visitor.goto(route))!.status()).toBe(404);
  await visitor.goto("/articles");
  await expect(visitor.locator(`#artGrid a[href="${route}"]`)).toHaveCount(0);
  await editorPage.getByRole("button", { name: "رجعه للموقع" }).click();
  await expect(editorPage.getByText("ظاهر على الموقع.")).toBeVisible();
  expect((await visitor.goto(route))!.status()).toBe(200);
  await visitor.context().close();
});

test("صفحة هبوط: تعديل السعر، صفحة جديدة من عرض موجود، طلب منها، وإخفاء", async ({ browser }) => {
  test.setTimeout(150_000);
  const visitor = await freshPage(browser);
  const box = (path: string) => editorPage.locator(`[id="f:${path}"]`);
  const open = (section: string) => editorPage.locator("summary", { hasText: section }).first().click();
  const publish = async () => {
    await editorPage.getByRole("button", { name: "انشر" }).click();
    await expect(editorPage.getByText("اتنشر على الموقع.")).toBeVisible();
  };
  await visitor.goto("/offer/asas");
  await expect(visitor.locator("#price .now")).toContainText("54,990");

  /* المكتوبة في الملفات بتتعدل زي أي صفحة، والعداد بيظهر بميعاد حقيقي بس. */
  await editorPage.goto("/admin/content");
  await editorPage.getByRole("link", { name: "باقة الأساس", exact: true }).click();
  await shot(editorPage, "offer-editor");
  await open("السعر");
  await box("price.before").fill("50000");
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("لازم يبقى أكبر من السعر الحالي")).toBeVisible();
  await box("price.before").fill("60000");
  await box("price.ends").fill(new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10));
  await publish();
  await visitor.reload();
  await expect(visitor.locator("#price .was")).toContainText("60,000");
  await expect(visitor.locator("[data-end] b").first()).toHaveText(/^[45]$/);

  /* صفحة جديدة بكلام العرض ده، من غير سعره ولا ميعاده. */
  await editorPage.goto("/admin/content");
  await editorPage.getByRole("link", { name: "صفحة هبوط جديدة", exact: true }).click();
  await shot(editorPage, "offer-new");
  await editorPage.getByLabel("اسم العرض").fill("عرض تجربة");
  await editorPage.getByLabel("لينك الصفحة بالإنجليزي").fill("test-offer");
  await editorPage.getByLabel("ابدأ بكلام عرض موجود").selectOption("asas");
  await editorPage.getByRole("button", { name: "ابدأ الصفحة" }).click();
  await editorPage.waitForURL("**/admin/content/offer/test-offer");
  await expect(box("code")).toHaveValue("LP-03");
  await expect(box("price.now")).toHaveValue("");
  await editorPage.getByRole("button", { name: "انشر" }).click();
  await expect(editorPage.getByText("اكتب السعر، أو كلام مكانه")).toBeAttached();
  expect((await visitor.goto("/offer/test-offer"))!.status()).toBe(404);
  await box("price.now").fill("1500");
  await publish();
  expect((await visitor.goto("/offer/test-offer"))!.status()).toBe(200);
  await expect(visitor.locator("#price .now")).toContainText("1,500");

  /* الطلب بيتسجل باسم العرض وكوده واللي الزائر علم عليه. */
  const pain = visitor.locator("[data-pain]").first();
  await pain.click();
  await expect(pain).toHaveAttribute("aria-pressed", "true");
  await visitor.locator("#ask [name=n]").fill("عميل هبوط");
  await visitor.locator("#ask [name=t]").fill("01022223333");
  await visitor.waitForTimeout(2_000);
  await visitor.locator("#ask [type=submit]").click();
  await expect(visitor.locator("#ask .done")).toContainText("SW-");
  await ownerPage.goto("/admin/requests");
  await ownerPage.getByLabel("بحث").fill("01022223333");
  await ownerPage.getByRole("button", { name: "اعرض" }).click();
  await ownerPage.getByRole("link", { name: /^SW-/ }).first().click();
  await expect(ownerPage.getByText("عرض تجربة، LP-03")).toBeVisible();
  await expect(ownerPage.getByText(/علم على/)).toBeVisible();

  await editorPage.reload();
  await editorPage.getByRole("button", { name: "اخفيها من الموقع" }).click();
  await editorPage.getByRole("button", { name: "متأكد، اخفيها" }).click();
  await expect(editorPage.getByText("رجعها للموقع")).toBeVisible();
  expect((await visitor.goto("/offer/test-offer"))!.status()).toBe(404);
  await expect(visitor.locator('main a[href*="wa.me"]')).toBeVisible();
  await visitor.context().close();
});

test("الدخول مرة تانية محتاج الكود، والخروج من كل الأجهزة بيقفل الكل", async ({ browser }) => {
  const other = await freshPage(browser);
  await signIn(other, "owner@sweed.test", "wrong-wrong-wrong");
  await expect(other.getByText("البريد أو كلمة السر مش مظبوطين.")).toBeVisible();
  await signIn(other, "owner@sweed.test");
  await other.getByLabel("الكود من تطبيق الأكواد").fill("000000");
  await other.getByRole("button", { name: "تأكيد" }).click();
  await expect(other.getByText("الكود مش مظبوط أو خلص وقته.")).toBeVisible();
  await other.getByLabel("الكود من تطبيق الأكواد").fill(totp(secret));
  await other.getByRole("button", { name: "تأكيد" }).click();
  await other.waitForURL("**/admin");
  await other.goto("/admin/log");
  await expect(other.getByRole("cell", { name: "دعا شخص" })).toBeVisible();
  await shot(other, "log");
  await other.getByRole("button", { name: "خروج من كل الأجهزة" }).click();
  await other.waitForURL("**/admin/login");
  await ownerPage.goto("/admin/requests");
  await ownerPage.waitForURL("**/admin/login");
});
