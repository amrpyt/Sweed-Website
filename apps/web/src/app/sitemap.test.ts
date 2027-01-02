import { describe, expect, test } from "bun:test";
import { siteConfig } from "@/content/site";
import sitemap from "./sitemap";

/** T14-5 القسم 11. */

describe("public sitemap", async () => {
  const pages = await sitemap();
  const urls = pages.map((entry) => entry.url);

  test("the base url comes from the environment, not a domain typed in the code", () => {
    /* لحد ما الدومين يتأكد القيمة المؤقتة هي لينك فيرسل. */
    expect(siteConfig.url).toBe(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sweed-website.vercel.app");
    for (const url of urls) expect(url.startsWith(siteConfig.url)).toBe(true);
  });

  test("publishes canonical software-development and excludes the legacy development alias", () => {
    expect(urls).toContain(`${siteConfig.url}/services/software-development`);
    expect(urls).not.toContain(`${siteConfig.url}/services/development`);
  });

  test("publishes every public route the brief lists", () => {
    for (const path of [
      "/",
      "/services",
      "/portfolio",
      "/offers",
      "/articles",
      "/services/diagnosis",
      "/contact",
      "/privacy",
      "/terms",
      "/articles/project-needs-direction",
    ]) {
      expect(urls).toContain(path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`);
    }
  });

  test("keeps pages the owner has not seen out, and redirected addresses too", () => {
    const closed = /\/(go|faq|enterprise|products|diagnosis|work)(\/|$)|\/portfolio\/./;
    const paths = urls.map((url) => new URL(url).pathname);
    expect(paths.filter((path) => closed.test(path))).toEqual(["/services/diagnosis"].filter((path) => closed.test(path)));
  });

  test("dates every entry, and articles carry their own publishing date", () => {
    const article = pages.find((entry) => entry.url.endsWith("/articles/ads-without-return"));
    expect(article?.lastModified).toBe("2026-07-18");
    for (const entry of pages) {
      const at = new Date(entry.lastModified as Date);
      expect(Number.isNaN(at.getTime())).toBe(false);
      expect(at.getFullYear()).toBeGreaterThanOrEqual(2026);
    }
  });
});
