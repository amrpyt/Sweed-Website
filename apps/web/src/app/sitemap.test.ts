import { describe, expect, test } from "bun:test";
import { siteConfig } from "@/content/site";
import sitemap from "./sitemap";

/** T14-5 القسم 11. */

describe("public sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);

  test("the base url comes from the environment, not a domain typed in the code", () => {
    /* لحد ما الدومين يتأكد القيمة المؤقتة هي لينك فيرسل. */
    expect(siteConfig.url).toBe(process.env.NEXT_PUBLIC_SITE_URL ?? "https://sweed-website.vercel.app");
    for (const url of urls) expect(url.startsWith(siteConfig.url)).toBe(true);
  });

  test("publishes canonical software-development and excludes the legacy development alias", () => {
    expect(urls).toContain(`${siteConfig.url}/services/software-development`);
    expect(urls).not.toContain(`${siteConfig.url}/services/development`);
  });

  test("publishes every public route the brief lists, diagnosis and enterprise included", () => {
    for (const path of [
      "/",
      "/services",
      "/portfolio",
      "/offers",
      "/products",
      "/articles",
      "/diagnosis",
      "/enterprise",
      "/faq",
      "/contact",
      "/articles/project-needs-direction",
    ]) {
      expect(urls).toContain(path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`);
    }
  });

  test("keeps landing pages out and dates every entry from the build, not a typed date", () => {
    expect(urls.some((url) => url.includes("/go/"))).toBe(false);
    for (const entry of sitemap()) {
      const at = new Date(entry.lastModified as Date);
      expect(Number.isNaN(at.getTime())).toBe(false);
      expect(at.getFullYear()).toBeGreaterThanOrEqual(2026);
    }
  });
});
