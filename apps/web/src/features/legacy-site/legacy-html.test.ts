import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { normalizeLegacyAccessibility } from "./legacy-accessibility";
import { join } from "node:path";

function readLegacyPage(file: string) {
  return readFileSync(new URL(`../../../site/pages/${file}`, import.meta.url), "utf8");
}

describe("legacy page accessibility normalization", () => {
  test("associates article search and newsletter fields with accessible names", () => {
    const body = normalizeLegacyAccessibility(readLegacyPage("blog.html"), "articles");

    expect(body).toContain('for="article-search"');
    expect(body).toContain('id="article-search"');
    expect(body).toContain('aria-label="تنفيذ البحث في المقالات"');
    expect(body).toContain('for="newsletter-email"');
    expect(body).toContain('id="newsletter-email"');
    expect(body).toContain('aria-label="صفحة المقالات السابقة"');
    expect(body).toContain('aria-label="صفحة المقالات التالية"');
    expect(body).toContain('<main id="main-content" tabindex="-1">');
  });

  // A4: صفحة الباقات وصفحة التواصل القديمة اتشالوا بأسعارهم. /offers بتتعرض
  // من الـ HTML المرجعي، و/contact مبنية بـ React.
  test("no longer ships the priced legacy offers and contact pages", () => {
    expect(existsSync(join(import.meta.dir, "../../../site/pages/offers.html"))).toBe(false);
    expect(existsSync(join(import.meta.dir, "../../../site/pages/contact.html"))).toBe(false);
  });

  // A4: صفحة المنتجات القديمة اتشالت بأسعارها وفلتر السعر، و/products بقت
  // معرض شغل مبني بـ React من content/catalog.ts.
  test("no longer ships the priced legacy products and FAQ pages", () => {
    expect(existsSync(join(import.meta.dir, "../../../site/pages/products.html"))).toBe(false);
    expect(existsSync(join(import.meta.dir, "../../../site/pages/faq.html"))).toBe(false);
  });

  test("adds the missing portfolio section heading level", () => {
    const body = normalizeLegacyAccessibility(readLegacyPage("portfolio.html"), "portfolio");

    expect(body).toContain('<h2 class="sweed-visually-hidden">مشروعات مختارة</h2>');
  });
});

describe("legacy page integration guards", () => {
  test("keeps trailing legacy scripts when stripping floating chrome", () => {
    const source = readFileSync(join(import.meta.dir, "legacy-html.ts"), "utf8");

    expect(source).toContain('(?=<!--|<script\\b|$)');
  });
});
