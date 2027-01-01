import { cache } from "react";

/** ترتيب الأكثر قراءة بالإيد، لحد ما الأرقام تكفي. */
export const mostReadByHand = [
  "marketing-metrics-that-matter",
  "how-to-choose-marketing-package",
  "why-ai-demo-helps-sales",
  "ads-without-return",
];

/** الأرقام بتكفي لما 4 مقالات كل واحد منهم يوصل 20 قراية في آخر 90 يوم. */
export const ENOUGH = { articles: 4, reads: 20, days: 90 };

type Reads = { slug: string; count: number }[];
const current = cache((): { reads: Reads } => ({ reads: [] }));
export const applyReads = (reads: Reads) => {
  current().reads = reads;
};

/** الأكثر قراءة من الأرقام، أو undefined لو لسه مش كفاية. shown المقالات اللي الزوار بيشوفوها. */
export function countedMostRead(
  shown: readonly string[],
  reads: Reads = current().reads,
): string[] | undefined {
  const list = reads
    .filter(({ slug, count }) => count >= ENOUGH.reads && shown.includes(slug))
    .sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug))
    .slice(0, ENOUGH.articles);
  return list.length === ENOUGH.articles
    ? list.map(({ slug }) => slug)
    : undefined;
}
