/**
 * صفحات جاهزة بس صاحب المشروع لسه ما شافهاش. بتفتح في لينك المراجعة، وبتفضل
 * مقفولة على الموقع الحقيقي كأنها مش موجودة لحد ما SHOW_DRAFT_PAGES يبقى true.
 * الملف ده بيتقري من next.config، فما يستوردش حاجة.
 */
export const draftRoutes = [
  "/faq",
  "/enterprise",
  "/products",
  "/portfolio/:slug",
  "/go/:campaign",
] as const;

export function areDraftPagesOpen(
  env: Record<string, string | undefined> = process.env,
): boolean {
  const setting = env.SHOW_DRAFT_PAGES?.trim().toLowerCase();
  if (setting) return setting === "true";
  return env.VERCEL_ENV !== "production";
}
