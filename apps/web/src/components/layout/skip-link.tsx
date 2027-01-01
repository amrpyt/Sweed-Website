/**
 * T14-5 القسم 15 بند 32: لينك "تخطي إلى المحتوى" لازم يكون في كل صفحة.
 * قبل كده كان جوه LegacyPage بس، فالصفحات المبنية React — المقالات
 * وتواصل معنا والتشخيص والتسويق الرقمي — كانت من غيره خالص.
 * بيتركب مرة واحدة في app/(legacy)/layout.tsx، فبيوصل كل صفحة.
 */
export function SkipLink() {
  return (
    <a className="sweed-skip-link" href="#main-content">
      تخطي إلى المحتوى
    </a>
  );
}
