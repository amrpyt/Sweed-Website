import { findNewArticle, newArticles } from "../new-articles";
import { seo, type SeoRoute } from "../seo";
import { topics, type Article } from "./types";
import { articles } from "./written";

/** كل المقالات اللي الزوار بيشوفوها، الأحدث الأول. بتتنده بعد loadContent. */
export const allArticles = (): readonly Article[] => {
  const added = newArticles();
  return added.length
    ? [...added, ...articles].sort((a, b) => b.date.localeCompare(a.date))
    : articles;
};

/** ترتيب الأكثر قراءة مكتوب بالإيد لحد ما القياس يتوصل. */
export const mostRead = [
  "marketing-metrics-that-matter",
  "how-to-choose-marketing-package",
  "why-ai-demo-helps-sales",
  "ads-without-return",
];

export const isArticle = (slug: string) =>
  allArticles().some((article) => article.slug === slug);
export function findArticle(slug: string): Article {
  const article =
    articles.find((item) => item.slug === slug) ?? findNewArticle(slug);
  if (!article) throw new Error(`مقال مش موجود: ${slug}`);
  return article;
}

export const fullTitle = ({ title }: Article) =>
  title.filter(Boolean).join(" ");
/** العنوان والوصف في جوجل. المقال الجديد مكتوبين معاه. */
export const articleSeo = (article: Article) =>
  findNewArticle(article.slug)?.seo ?? seo[articleHref(article) as SeoRoute];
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
export const minutesWord = ({ minutes }: Article) =>
  minutes === 1 || minutes > 10 ? "دقيقة" : "دقايق";
export const minutesText = (article: Article) =>
  `${article.minutes} ${minutesWord(article)}`;
export const articleHref = ({ slug }: Article) => `/articles/${slug}`;
export const nextArticle = (article: Article) => {
  const all = allArticles();
  const at = all.findIndex(({ slug }) => slug === article.slug);
  return all[(at + 1) % all.length]!;
};

/** مقالين من نفس الموضوع، ومقالين غيرهم. المكتوب في المقال نفسه بيكسب. */
export function suggested(article: Article) {
  const others = allArticles().filter(({ slug }) => slug !== article.slug);
  const pick = (written: string[], from: readonly Article[]) =>
    written.length ? written : from.slice(0, 2).map(({ slug }) => slug);
  const near = others.toSorted(
    (a, b) =>
      Number(b.topics.includes(article.topics[0])) -
      Number(a.topics.includes(article.topics[0])),
  );
  const similar = pick(article.similar, near);
  const interest = pick(
    article.interest,
    near.filter(({ slug }) => !similar.includes(slug)),
  );
  return { similar, interest };
}

export { articles, topics };
export type { Article, ArticleSection, Block, Topic } from "./types";
