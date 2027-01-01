import { projectNeedsDirection } from "./project-needs-direction";
import { adsWithoutReturn } from "./ads-without-return";
import { fiveBrandDecisions } from "./five-brand-decisions";
import { marketingMetricsThatMatter } from "./marketing-metrics-that-matter";
import { howToChooseMarketingPackage } from "./how-to-choose-marketing-package";
import { whyAiDemoHelpsSales } from "./why-ai-demo-helps-sales";
import { topics, type Article } from "./types";

/** كل المقالات، الأحدث الأول. المقال الجديد بيتكتب في ملف لوحده ويتضاف هنا. */
export const articles: readonly Article[] = [
  projectNeedsDirection,
  adsWithoutReturn,
  fiveBrandDecisions,
  marketingMetricsThatMatter,
  howToChooseMarketingPackage,
  whyAiDemoHelpsSales,
];

/** ترتيب الأكثر قراءة مكتوب بالإيد لحد ما القياس يتوصل. */
export const mostRead = [
  "marketing-metrics-that-matter",
  "how-to-choose-marketing-package",
  "why-ai-demo-helps-sales",
  "ads-without-return",
];

export function findArticle(slug: string) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) throw new Error(`مقال مش موجود في content/articles: ${slug}`);
  return article;
}

export const fullTitle = ({ title }: Article) => title.join(" ");
/** الكلام اللي البحث بيدور فيه. */
export const searchText = (article: Article) =>
  [
    fullTitle(article),
    article.text,
    article.problem.text,
    ...article.topics.map((topic) => topics[topic]),
    ...article.goals,
  ].join(" ");
const arabicDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  dateStyle: "long",
  timeZone: "UTC",
});
export const dateText = ({ date }: Article) =>
  arabicDate.format(new Date(date));
export const minutesWord = "دقايق";
export const minutesText = ({ minutes }: Article) =>
  `${minutes} ${minutesWord}`;
export const articleHref = ({ slug }: Article) => `/articles/${slug}`;
export const nextArticle = (article: Article) =>
  articles[(articles.indexOf(article) + 1) % articles.length]!;

export { topics };
export type { Article, ArticleSection, Block, Topic } from "./types";
