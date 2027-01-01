import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

/**
 * ألوان من التصميم المعتمد تباينها أقل من 4.5. مش بتتغير من غير كلمة صاحب المشروع، ومكتوبة
 * بأرقامها في docs/T14-6/REPORT.md. أي لونين غيرهم بيوقعوا الفحص.
 */
const approvedColors = new Set([
  "#ed2062 #ffffff",
  "#ffffff #ed2062",
  "#ed2062 #fdebf1",
  "#ed2062 #f9e6ee",
  "#ed2062 #f7f7f8",
  "#fde9ef #ed2062",
  "#fbc7d8 #ed2062",
  "#c98719 #ffffff",
  "#dbdbdb #6d6e70",
  "#7a7388 #f7f7f8",
]);

/** مشاكل سهولة الاستخدام في الصفحة المفتوحة، من غير الألوان المعتمدة. */
export async function wrongAccess(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  return violations.flatMap(({ id, nodes }) =>
    nodes.flatMap((node) => {
      const colors = node.any[0]?.data as
        { fgColor?: string; bgColor?: string } | undefined;
      const pair = `${colors?.fgColor} ${colors?.bgColor}`;
      return id === "color-contrast" && approvedColors.has(pair)
        ? []
        : [
            `${id} ${node.target.join(" ")} ${id === "color-contrast" ? pair : ""}`,
          ];
    }),
  );
}
