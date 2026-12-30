import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { articleRelatedService, articlesForm, articlesHero, articlesList } from "@/content/articles-page";
import { getServiceById } from "@/content/catalog";
import { articles } from "@/content/local-data";
import { ArticleDetailPage } from "./article-detail-page";
import { ArticlesPublicPage } from "./articles-public-page";

/** T14-5 القسم 8.8: المقالات، 3 أقسام، وقسم واحد من الأحدث. */

const markup = renderToStaticMarkup(<ArticlesPublicPage />);

describe("articles page, section 8.8", () => {
  test("ships the three sections in the brief's order", () => {
    const order = ["top", "list", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the headings exactly as the brief does", () => {
    expect(articlesHero.title).toBe("اقرا قبل ما تصرف");
    expect(articlesHero.lead).toBe("كلام من السوق يوفر عليك تجربة غالية");
    expect(articlesForm.title).toBe("في حاجة قريتها وحاصلة عندك؟");
    expect(articlesForm.lead).toBe("احكيلنا عنها");
    for (const copy of [articlesHero.title, articlesHero.lead, articlesForm.title, articlesForm.lead]) {
      expect(markup).toContain(copy);
    }
  });

  test("carries the six renamed titles from the brief's table", () => {
    const titles = Object.fromEntries(articles.map((entry) => [entry.slug, entry.title]));
    expect(titles).toEqual({
      "project-needs-direction": "بتشتغل كتير والمكسب قليل؟ شوف المشكلة في إيه",
      "ads-without-return": "بتصرف على الإعلانات ومفيش عائد؟ اعرف الفلوس بتضيع في إيه",
      "five-brand-decisions": "5 حاجات تتأكد منهم قبل ما تعمل اللوجو",
      "how-to-choose-marketing-package": "تختار باقة التسويق المناسبة إزاي؟",
      "why-ai-demo-helps-sales": "ليه العميل بيقرر أسرع لما يشوف مثال قدامه؟",
      "marketing-metrics-that-matter": "5 أرقام بص عليهم قبل ما تزود ميزانية التسويق",
    });
    for (const title of Object.values(titles)) expect(markup).toContain(title);
  });

  test("shows the newest first, up to twelve, and never repeats an image", () => {
    expect(articlesList.maxOnPage).toBe(12);
    /* الأحدث أول واحد، وهو الكبير */
    const newest = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0]!;
    const positions = articles.map((entry) => markup.indexOf(entry.title));
    expect(markup.indexOf(newest.title)).toBe(Math.min(...positions));
    const sources = [...markup.matchAll(/src="([^"]*\/images\/articles\/[^"]*)"/g)].map((hit) => hit[1]);
    expect(new Set(sources).size).toBe(sources.length);
  });

  test("writes the date and the reading time in latin digits", () => {
    /* القسم 8.8: 20 يوليو 2026، و6 دقايق قراية */
    expect(markup).toContain("20 يوليو 2026");
    expect(markup).toContain("6 دقايق قراية");
    expect(markup).not.toMatch(/[\u0660-\u0669]/u);
  });

  test("drops the old browser, the blog and the six-posts strip", () => {
    for (const gone of ["الأكثر مشاهدة", "المدونة", "سهلة المسح", "اقرا المقال"]) {
      expect(markup).not.toContain(gone);
    }
    for (const gone of [
      "article-browser.tsx",
      "articles-executive-page.tsx",
      "../pages/article-detail-public-page.tsx",
    ]) {
      expect(existsSync(join(import.meta.dir, gone))).toBe(false);
    }
  });
});

describe("article page, section 8.8", () => {
  test("ends with one related service and then the form", () => {
    for (const article of articles) {
      const page = renderToStaticMarkup(<ArticleDetailPage article={article} />);
      const service = getServiceById(articleRelatedService[article.slug]!);
      expect(service).toBeDefined();
      expect(page).toContain(service!.name);
      expect(page.indexOf('id="service"')).toBeLessThan(page.indexOf('id="contact"'));
      expect(page).toContain('name="phone"');
    }
  });
});
