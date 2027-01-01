import { expect, test, type Page } from "@playwright/test";
import { press } from "./press";

/** الفورمين الوحيدين في الموقع: الحجز وطلب العرض. */
const NUMBER = "SW-270101-AB12";

async function save(page: Page) {
  const bodies: string[] = [];
  await page.route("**/api/requests", (route) => {
    bodies.push(route.request().postData() ?? "");
    return route.fulfill({ status: 201, json: { ok: true, number: NUMBER } });
  });
  return bodies;
}

async function fillBooking(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" });
  for (const key of ["need", "pain", "sec", "stg", "goal", "who"]) {
    const question = page.locator(`[data-k=${key}]`);
    await press(question.locator(".kq-o").nth(1));
    await expect(question).toBeHidden();
  }
  await page.fill("[name=n]", "تجربة");
  await page.fill("[name=m]", "٠١٠١٢٣٤٥٦٧٨");
  await page.fill("[name=a]", "محل");
  await press(page.locator("#kNext"));
  for (const key of ["day", "hour", "place"])
    await press(page.locator(`[data-pickt=${key}] button:enabled`).first());
  await expect(page.locator("[name=agree]")).not.toBeChecked();
  await press(page.locator("#kNext"));
  await expect(page.locator(".kf-e")).toContainText("محتاجين موافقتك");
  await page.check("[name=agree]");
}

const failed = async (page: Page) =>
  page.route("**/api/requests", (route) =>
    route.fulfill({ status: 503, json: { ok: false } }),
  );

test("الحجز: الفشل بيحافظ على الكلام، والنجاح برقم محفوظ بس", async ({
  page,
}) => {
  await failed(page);
  await fillBooking(page, "/contact?source=home-offers");
  await press(page.locator("#kNext"));
  await expect(page.locator(".kf-e")).toContainText("الطلب ما وصلش");
  await expect(page.locator("a.kf-r")).toHaveAttribute("href", /wa\.me/);
  /* الرسالة فيها كلام الزائر، فبتتحط وقت الضغط بس. */
  await page.route(/wa\.me/, (route) => route.fulfill({ status: 204 }));
  const opened = page.waitForRequest(/wa\.me/);
  await press(page.locator("a.kf-r"));
  expect(new URL((await opened).url()).searchParams.get("text")).toContain("تجربة");
  await expect(page.locator("[name=n]")).toHaveValue("تجربة");
  await expect(page.locator(".kf-ok")).not.toContainText(NUMBER);

  await page.unroute("**/api/requests");
  const bodies = await save(page);
  await press(page.locator("#kNext"));
  await expect(page.locator(".kf-ok")).toContainText(NUMBER);
  expect(bodies).toHaveLength(1);
  const { request } = JSON.parse(bodies[0]!) as {
    request: Record<string, unknown>;
  };
  expect(JSON.stringify(request)).toContain("home-offers");
});

test("صفحة الحملة بتستخدم نفس فورم الحجز", async ({ page }) => {
  const bodies = await save(page);
  await fillBooking(page, "/go/diagnosis");
  await press(page.locator("#kNext"));
  await expect(page.locator(".kf-ok")).toContainText(NUMBER);
  expect(bodies[0]).toContain("/go/diagnosis");
});

test("طلب العرض: الخانة الناقصة بتتقال، والفشل معاه واتساب، والنجاح برقم", async ({
  page,
}) => {
  await failed(page);
  /* جاي من صفحة في الموقع، واسمها بيوصل مع الطلب للإحصائيات. */
  await page.goto("/about");
  await page.evaluate(() => location.assign("/offers"));
  await page.waitForURL("**/offers", { waitUntil: "networkidle" });
  await press(page.locator("#main-packages .pk [data-pick]").first());
  await expect(page.locator('.cf [name="o"]')).not.toHaveValue("");
  await press(page.locator(".cf [data-send]"));
  await expect(
    page.locator(".cf small").filter({ hasText: /\S/ }).first(),
  ).toBeVisible();

  await page.fill(".cf [name=n]", "تجربة");
  await page.fill(".cf [name=t]", "01012345678");
  await press(page.locator(".cf [data-send]"));
  await expect(page.locator('.cf a[href*="wa.me"]')).toBeVisible();
  await expect(page.locator(".cf [name=n]")).toHaveValue("تجربة");

  await page.unroute("**/api/requests");
  const bodies = await save(page);
  await press(page.locator(".cf [data-send]"));
  await expect(page.locator(".cf")).toContainText(NUMBER);
  expect(JSON.parse(bodies[0]!)).toMatchObject({ request: { source: "/about" } });
});

test("اللي يعدل طلبه بعد الفشل، التعديل بيوصل بمفتاح جديد", async ({
  page,
}) => {
  const sent: { key: string; n: string }[] = [];
  await page.route("**/api/requests", (route) => {
    const { request } = JSON.parse(route.request().postData()!) as {
      request: { key: string; n: string };
    };
    sent.push(request);
    return route.fulfill({ status: 503, json: { ok: false } });
  });
  await page.goto("/offers", { waitUntil: "networkidle" });
  await page.fill(".cf [name=n]", "تجربة");
  await page.fill(".cf [name=t]", "01012345678");
  const send = async (count: number) => {
    await press(page.locator(".cf [data-send]"));
    await expect.poll(() => sent.length).toBe(count);
    await expect(page.locator('.cf a[href*="wa.me"]')).toBeVisible();
  };
  await send(1);
  await send(2);
  await page.fill(".cf [name=n]", "تجربة معدلة");
  await send(3);
  expect(sent[1]!.key).toBe(sent[0]!.key);
  expect(sent[2]!.key).not.toBe(sent[0]!.key);
  expect(sent[2]!.n).toBe("تجربة معدلة");
});

test("مفيش فورم تالت في أي صفحة", async ({ page }) => {
  for (const path of [
    "/",
    "/services",
    "/services/branding",
    "/enterprise",
    "/products",
    "/portfolio",
  ]) {
    await page.goto(path);
    await expect(
      page.locator("main :is(input, textarea)[name=n]"),
      path,
    ).toHaveCount(0);
  }
});
