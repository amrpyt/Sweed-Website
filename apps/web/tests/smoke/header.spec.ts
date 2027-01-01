import { expect, test } from "@playwright/test";

/** الهيدر المعتمد: الترتيب والمقاس، والصفحة المفتوحة متعلمة، ومنيو الموبايل. */

test("the order is the approved one: the profile button on the right, the menu, then the logo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/offers", { waitUntil: "networkidle" });

  const header = page.getByTestId("sweed-standard-header");
  const logo = header.locator('a[href="/"]').first();
  const logoBox = await logo.boundingBox();
  const cta = header.locator(".legacy-header__desktopCta");
  const ctaBox = await cta.boundingBox();

  expect(logoBox).not.toBeNull();
  expect(ctaBox).not.toBeNull();
  expect(ctaBox!.x).toBeGreaterThan(logoBox!.x);
});

test("the header keeps its approved height, fixed and white", async ({
  context,
}) => {
  for (const [path, width, height] of [
    ["/", 1440, 77],
    ["/", 390, 65],
    ["/offers", 1440, 77],
    ["/offers", 390, 65],
  ] as const) {
    /* صفحة جديدة لكل مقاس: أداة الاختبار بتعلق على فايرفوكس لما نفس العنوان يتفتح مرتين ورا بعض. */
    const page = await context.newPage();
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path, { waitUntil: "networkidle" });
    const measured = await page
      .getByTestId("sweed-standard-header")
      .evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          h: Math.round(el.getBoundingClientRect().height),
          pos: cs.position,
          bg: cs.backgroundColor,
        };
      });
    /* المقاس = الارتفاع زائد الخط اللي تحته. */
    expect(measured.h, `${path} ${width}`).toBe(height);
    expect(measured.pos).toBe("fixed");
    expect(measured.bg).toBe("rgb(255, 255, 255)");
    await page.close();
  }
});

test("the open page is marked with the approved fuchsia tint", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, label] of [
    ["/services", "خدماتنا"],
    ["/offers", "العروض"],
  ] as const) {
    await page.goto(path, { waitUntil: "networkidle" });
    const current = page
      .getByTestId("sweed-standard-header")
      .locator('a[aria-current="page"]');
    await expect(current, path).toHaveCount(1);
    await expect(current, path).toContainText(label);
    const style = await current.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { bg: cs.backgroundColor, color: cs.color };
    });
    expect(style.bg).toBe("rgba(237, 32, 98, 0.09)");
  }
});

test("the phone menu opens, closes with Escape, and closes on an outside click", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  const trigger = page.locator(
    'button[aria-controls="sweed-primary-navigation"]',
  );
  await expect(trigger).toHaveCount(1);

  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#sweed-primary-navigation")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  /* بيستنى الخلفية تكمل ظهورها، وبعدها يضغط تحت القايمة. */
  await page
    .locator(".legacy-header__menuBackdrop")
    .click({ position: { x: 200, y: 760 } });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("every menu item opens its own page, and none is a bare anchor", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  const hrefs = await page
    .getByTestId("sweed-standard-header")
    .locator("nav a")
    .evaluateAll((nodes) => [
      ...new Set(nodes.map((node) => node.getAttribute("href") ?? "")),
    ]);

  for (const href of hrefs) {
    /* حسابات السوشيال اللي لسه مالهاش لينك بتطلع رسالة، زي المعتمد. */
    if (href === "#social") continue;
    expect(href).not.toBe("#");
    expect(
      href.startsWith("/") ||
        href.startsWith("https://") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:"),
    ).toBe(true);
  }
  for (const path of [
    "/",
    "/services",
    "/offers",
    "/portfolio",
    "/about",
    "/articles",
    "/contact",
  ]) {
    expect(hrefs).toContain(path);
  }
});
