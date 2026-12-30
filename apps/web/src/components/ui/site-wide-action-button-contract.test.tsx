import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { articles } from "@/content/local-data";
import { getKnowledgeArticles } from "@/content/public-site/articles-page";
import { AiAdvisorWidget } from "@/features/ai-advisor/ai-advisor-widget";
import { ArticleBrowser } from "@/features/public-site/articles/article-browser";
import { PortfolioPublicPage } from "@/features/public-site/portfolio/portfolio-public-page";
import { ServicesPublicPage } from "@/features/public-site/pages/services-public-page";
import { Button, ButtonLink } from "./button";

function actionElementsContaining(html: string, text: string) {
  const elements = html.match(/<(?:a|button)\b[^>]*>[\s\S]*?<\/(?:a|button)>/g) ?? [];
  return elements.filter((element) => element.replace(/<[^>]+>/g, "").includes(text));
}

/* T14-5 B4: الزرار الجديد من غير طبقة ملء. اللي بيتفحص دلوقتي إن كل زرار في
   الموقع طالع من المكون الواحد: كلاس actionButton ومعاه نوع من التلاتة. */
function expectCanonicalAction(html: string, text: string, minimumMatches = 1) {
  const matches = actionElementsContaining(html, text);

  expect(matches.length).toBeGreaterThanOrEqual(minimumMatches);
  for (const match of matches) {
    expect(match).toContain("data-sweed-action-label");
    expect(match).not.toContain("sweed-action-fill");
  }
}

describe("site-wide SWEED CTA contract", () => {
  test("shared Button and ButtonLink render the canonical fill mechanism", () => {
    const html = renderToStaticMarkup(
      <>
        <Button>نفّذ الإجراء</Button>
        <ButtonLink href="/contact" variant="secondary">تواصل معنا</ButtonLink>
      </>,
    );

    expectCanonicalAction(html, "نفّذ الإجراء");
    expectCanonicalAction(html, "تواصل معنا");
  });

  test("public marketing CTAs use the canonical action mechanism", () => {
    const services = renderToStaticMarkup(<ServicesPublicPage />);
    const portfolio = renderToStaticMarkup(<PortfolioPublicPage />);
    const articleBrowser = renderToStaticMarkup(<ArticleBrowser articles={getKnowledgeArticles(articles)} />);

    // T14-5 §7: الكلام المسموح على الزراير. "ناقش خدمة" كان اتشال من
    // الصفحة من زمان والاختبار فضل بيدور عليه، فكان بيرسب.
    expectCanonicalAction(services, "التفاصيل", 16);
    expectCanonicalAction(services, "اطلب الخدمة", 16);
    /* القسم 8.5: كارت المشروع كله لينك، فالكلام اللي عليه مش زرار. */
    expect(portfolio).toContain("شوف المشروع");
    expectCanonicalAction(articleBrowser, "اقرا المقال");
  });

  test("the advisor widget keeps the canonical action mechanism behind its flag", () => {
    const advisor = renderToStaticMarkup(<AiAdvisorWidget />);

    expectCanonicalAction(advisor, "إرسال التذكرة");
  });

  test("the retired demo routes are gone from the app", () => {
    for (const route of ["crm-ai-demo", "midu-clone"]) {
      expect(existsSync(new URL(`../../app/(marketing)/${route}`, import.meta.url))).toBe(false);
    }

    expect(existsSync(new URL("../../features/crm-ai-demo", import.meta.url))).toBe(false);
  });
});
