import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { portfolioFilters, portfolioForm, portfolioHero, projectPageSections } from "@/content/portfolio-page";
import { projects } from "@/content/projects";
import { PortfolioPublicPage } from "./portfolio-public-page";
import { ProjectDetailPublicPage } from "./project-detail-public-page";

/** T14-5 القسم 8.5: أعمالنا، 3 أقسام بدل 9، ومعاها صفحة كل مشروع. */

const markup = renderToStaticMarkup(<PortfolioPublicPage />);

describe("portfolio page, section 8.5", () => {
  test("ships the three sections, no more", () => {
    const order = ["top", "work", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the header and the form exactly as the brief does", () => {
    expect(portfolioHero.title).toBe("مش هنقولك بنعرف نعمل إيه، شوف بنفسك");
    expect(portfolioHero.lead).toBe("اختار مجالك، وشوف عملنا إيه لحد زيك");
    expect(portfolioForm.title).toBe("شفت حاجة شبه مشروعك؟");
    expect(portfolioForm.lead).toBe("قولنا عليها، ونبدأ من عندك إنت");
    expect(markup).toContain('name="phone"');
  });

  test("offers both filter rows, each starting at all", () => {
    for (const label of [portfolioFilters.sectorLabel, portfolioFilters.serviceLabel]) {
      expect(markup).toContain(`aria-label="${label}"`);
    }
    for (const sector of ["تطوير عقاري", "خدمات يومية", "صناعة", "استشارات"]) {
      expect(markup).toContain(`>${sector}<`);
    }
    for (const group of ["براند", "تسويق", "فيديو", "دعاية", "مواقع"]) {
      expect(markup).toContain(`>${group}<`);
    }
    expect([...markup.matchAll(/aria-pressed="true"/g)]).toHaveLength(2);
  });

  test("shows every project card with its four parts", () => {
    for (const project of projects) {
      expect(markup).toContain(project.title);
      expect(markup).toContain(project.line);
      expect(markup).toContain(`/portfolio/${project.slug}`);
    }
    expect([...markup.matchAll(/شوف المشروع/g)]).toHaveLength(projects.length);
  });

  test("drops the invented numbers and the stale copy", () => {
    /* الأرقام كانت نسب مكتوبة في المية، والـ 83 مشروع والـ 1,025 مشاركة.
       الأرقام اللي في الماركب دلوقتي كلها جوه الرسمة، مش كلام للزائر. */
    for (const gone of ["في المية", "1,025", "Screenshot", "السيكشن ده", "مصنع"]) {
      expect(markup).not.toContain(gone);
    }
    for (const stale of [/>\s*9[568]\s*%?</u, />\s*79\s*%?</u, />\s*83\s+مشروع/u]) {
      expect(markup).not.toMatch(stale);
    }
  });
});

describe("project page, section 8.5", () => {
  const project = projects[0]!;
  const page = renderToStaticMarkup(<ProjectDetailPublicPage project={project} />);

  test("opens with the name and the sector, then the three cards", () => {
    expect(page).toContain(project.title);
    expect(page).toContain(project.sector);
    const order = ["top", "story", "media", "contact"];
    let cursor = -1;
    for (const id of order) {
      const at = page.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the section-5 line into what we did, and leaves the rest temporary", () => {
    expect(page).toContain(projectPageSections.problem);
    expect(page).toContain(projectPageSections.work);
    expect(page).toContain(projectPageSections.result);
    expect(page).toContain(project.line);
    expect(page).toContain('data-placeholder="project-problem"');
    expect(page).toContain('data-placeholder="project-result"');
  });

  test("every project is still waiting for its real data", () => {
    /* القسم 8.5: كل صفحة مشروع noindex لحد ما placeholder تبقى false */
    expect(projects.every((entry) => entry.placeholder)).toBe(true);
  });
});
