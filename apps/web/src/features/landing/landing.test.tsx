import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "@/app/sitemap";
import { getLandingPage, landingFaq, landingPages, publishedLandingPages } from "@/content/landing";
import { LandingPage } from "./landing-page";

/** T14-5 القسم 11: صفحات الهبوط. */

describe("landing pages, section 11", () => {
  const diagnosis = getLandingPage("diagnosis");
  if (!diagnosis) throw new Error("go/diagnosis is missing");
  const markup = renderToStaticMarkup(<LandingPage page={diagnosis} />);
  const sitemapUrls = sitemap().map((entry) => entry.url);

  test("only the diagnosis landing is open; the other three wait to be asked for", () => {
    expect(landingPages.map((page) => page.slug)).toEqual(["diagnosis", "packages", "marketing", "advertising"]);
    expect(publishedLandingPages.map((page) => page.slug)).toEqual(["diagnosis"]);
  });

  test("the diagnosis landing says the brief's heading and lead word for word", () => {
    expect(diagnosis.title).toBe("شغلك كويس، بس في حاجة واقفة؟");
    expect(diagnosis.lead).toBe("ساعة واحدة مع سويد وتعرف هي إيه، وتبدأ بإيه الأول.");
    expect(markup).toContain(diagnosis.title);
    expect(markup).toContain(diagnosis.lead);
  });

  test("ships the seven sections in the brief's order", () => {
    let cursor = -1;
    for (const id of ["top", "problem", "outcome", "steps", "why", "faq"]) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
    /* القسم السابع هو الشريط الثابت */
    expect(markup).toContain("احجز جلسة التشخيص");
  });

  test("carries no site menu and no big footer, only the logo and a privacy link", () => {
    expect(markup).not.toContain("sweed-common-footer");
    expect(markup).not.toContain("استكشف");
    expect(markup).toContain('href="/privacy"');
    expect(markup).toContain("sweed-logo-official.svg");
  });

  test("the questions are the first four of the session group", () => {
    expect(landingFaq).toHaveLength(4);
    for (const item of landingFaq) expect(markup).toContain(item.question);
  });

  test("every landing is kept out of google and out of the sitemap", () => {
    const route = readFileSync(new URL("../../app/(legacy)/go/[campaign]/page.tsx", import.meta.url), "utf8");
    expect(route).toContain("robots: { index: false, follow: false }");
    /* الخريطة نفسها، مش الكود: ولا عنوان فيها من صفحات الحملات. */
    expect(sitemapUrls.some((url) => url.includes("/go/"))).toBe(false);
  });
});
