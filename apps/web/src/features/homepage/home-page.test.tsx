import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  homeFaqArticles,
  homeForm,
  homeHero,
  homePackages,
  homeProblems,
  homeProcess,
  homeServices,
  homeWork,
} from "@/content/home-page";
import { faqItems } from "@/content/faq";
import { HomePage } from "./home-page";

/**
 * T14-5 القسم 8.1: الاختبار بيتأكد إن الرئيسية 8 أقسام بالكلام اللي في
 * البرومت بالحرف، وبالأشكال والحركات اللي في جدول القسم 8.1.
 */

const markup = renderToStaticMarkup(<HomePage />);

describe("homepage, section 8.1", () => {
  test("ships the eight approved sections, no more", () => {
    const ids = [...markup.matchAll(/id="(home|problems|process|services|packages|work|faq|articles|contact)"/g)].map(
      (match) => match[1],
    );
    expect(new Set(ids)).toEqual(new Set(["home", "problems", "process", "services", "packages", "work", "faq", "articles", "contact"]));
  });

  test("writes the hero copy exactly as the brief does", () => {
    expect(homeHero.title).toBe("نصنع العلامات التي تقود المستقبل");
    expect(homeHero.lead).toBe(
      "شغلك كويس، بس مش كل الناس عارفة. نعرف إيه اللي واقف الأول، وبعدها نبنيلك اسم الناس تفتكره وتشتري منه.",
    );
    expect(homeHero.eyebrow).toBe("في مستوى تاني");
    /* القسم 8.1: لون البلوك #e2185b */
    expect(homeHero.blockSurface).toBe("#e2185b");
    expect(homeHero.actions.map((action) => action.label)).toEqual(["احجز جلسة التشخيص", "شوف الشغل"]);
  });

  test("keeps the six problem cards and what each one opens", () => {
    expect(homeProblems.title).toBe("أنهي جملة فيهم بتقولها كل يوم؟");
    expect(homeProblems.cards).toHaveLength(6);
    expect(homeProblems.cards.map((card) => card.href)).toEqual([
      "/diagnosis",
      "/services/digital-marketing",
      "/services/branding",
      "/diagnosis",
      "/services/advertising",
      "/services/software-development",
    ]);
    /* M5 على كلمة "كل يوم" */
    expect(homeProblems.highlight).toBe("كل يوم");
    expect(markup).toContain("<mark>كل يوم</mark>");
  });

  test("keeps the four process steps", () => {
    expect(homeProcess.title).toBe("قبل ما نعمل أي حاجة، بنقعد معاك");
    expect(homeProcess.steps.map((step) => step.title)).toEqual([
      "نسمعك ونعرف المشكلة",
      "نتفق على اللي هيتعمل ومكتوب بكام يوم",
      "ننفذ وإنت بتوافق على كل خطوة",
      "نفضل معاك بعد التسليم",
    ]);
  });

  test("keeps the six service cards with the approved lines", () => {
    expect(homeServices.title).toBe("محتاج إيه دلوقتي؟");
    expect(homeServices.lead).toBe("من اللوجو لحد لوحة المحل، كله عندنا.");
    expect(homeServices.cards).toHaveLength(6);
    expect(homeServices.cards.map((card) => card.name)).toEqual([
      "الاستشارات وتطوير الأعمال",
      "البراند والهوية البصرية",
      "التسويق الشهري",
      "المحتوى والفيديو",
      "الدعاية واللوحات والمطبوعات",
      "البرمجة والتطوير",
    ]);
    expect(homeServices.action.label).toBe("التفاصيل");
    expect(homeServices.action.href).toBe("/services");
  });

  test("points the packages section at the comparison page", () => {
    expect(homePackages.title).toBe("هتبدأ من أنهي باقة؟");
    expect(homePackages.lead).toBe("3 باقات لتأسيس البراند، ومعاهم تسويق كل شهر.");
    expect(homePackages.action).toEqual({ label: "قارن الباقات", href: "/offers" });
    /* القسم 5: التلات باقات بأسمائهم المعتمدة */
    expect(markup).toContain("الأساس");
    expect(markup).toContain("المتكاملة");
    expect(markup).toContain("الشاملة");
  });

  test("keeps the work section copy and its placeholders", () => {
    expect(homeWork.title).toBe("شغل عملناه، وناس اشتغلنا معاهم");
    expect(homeWork.action).toEqual({ label: "شوف الشغل", href: "/portfolio" });
    /* القسم 10: 8 شعارات و3 آراء، كلهم كلام مؤقت واضح */
    expect([...markup.matchAll(/data-placeholder="client-logo"/g)]).toHaveLength(16);
    expect([...markup.matchAll(/data-placeholder="testimonial-quote"/g)]).toHaveLength(3);
  });

  test("shows the first five questions from 8.11", () => {
    expect(homeFaqArticles.faqTitle).toBe("أسئلة بتتسأل كتير");
    expect(homeFaqArticles.articlesTitle).toBe("اقرا قبل ما تصرف");
    for (const item of faqItems.slice(0, 5)) expect(markup).toContain(item.question);
    /* القسم 7: سؤال واحد مفتوح في المرة، و aria-expanded */
    expect(markup).toContain('aria-expanded="false"');
  });

  test("ends with the unified form", () => {
    expect(homeForm.title).toBe("إيه اللي تاعبك في شغلك؟");
    expect(markup).toContain('name="name"');
    expect(markup).toContain('name="phone"');
  });

  test("drops everything 8.1 says to remove", () => {
    /* صورة المبنى المرسومة، والفيديو الأجنبي، وقسم الأرقام، والصورة اللي كانت في المشاكل */
    expect(markup).not.toContain("sweed-building");
    expect(markup).not.toContain("blit-scroll");
    expect(markup).not.toContain("compass-problems");
    expect(markup).not.toContain("\u0645\u0635\u0646\u0639 \u0627\u0644\u0646\u062E\u0628\u0629");
    expect(markup).not.toContain("22%");
  });
});
