/**
 * T14-5 القسم 8.8: التاريخ والمدة بأرقام إنجليزي، زي 20 يوليو 2026.
 * Intl بـ ar-EG لوحدها بتطلع أرقام هندية، فالأرقام بتتسحب بـ nu-latn.
 */

const articleDateFormatter = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(value: string) {
  return articleDateFormatter.format(new Date(`${value}T00:00:00Z`));
}
