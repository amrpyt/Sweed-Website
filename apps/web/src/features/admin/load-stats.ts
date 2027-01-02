import "server-only";
import { api } from "../../../convex/_generated/api";
import { articles, fullTitle } from "@content/articles";
import { loadContent } from "@/features/content/load";
import { publishedArticles, publishedOfferPages, publishedServices } from "@/features/content/published";
import { backend } from "./session";
import { articleStats, readRange, startsAt, summarise, type ReadRow, type StatRow } from "./stats";

/** أكتر من كده الأرقام بتبقى لأحدث طلبات، والصفحة بتقول ده. */
export const MAX_ROWS = 10_000;

export async function loadStats(params: { period?: string; from?: string; to?: string }) {
  const range = readRange(params, Date.now());
  const rows: StatRow[] = [];
  let cursor: string | null = null;
  let done = false;
  while (!done && rows.length < MAX_ROWS) {
    const result: { page: StatRow[]; isDone: boolean; continueCursor: string } = await backend().fetchAuthQuery(api.stats.rows, {
      paginationOpts: { numItems: 500, cursor },
      from: startsAt(range),
    });
    rows.push(...result.page);
    cursor = result.continueCursor;
    done = result.isDone;
  }
  const reads: ReadRow[] = [];
  for (let at: string | null = null, more = true; more; ) {
    const result: { page: ReadRow[]; isDone: boolean; continueCursor: string } = await backend().fetchAuthQuery(api.articles.rows, {
      paginationOpts: { numItems: 1000, cursor: at },
      from: range.from,
      to: range.to,
    });
    reads.push(...result.page);
    at = result.continueCursor;
    more = !result.isDone;
  }
  await loadContent();
  const [services, added, offers] = await Promise.all([
    publishedServices().catch(() => []),
    publishedArticles().catch(() => []),
    publishedOfferPages().catch(() => []),
  ]);
  const written = [...articles, ...added].map((article) => ({ slug: article.slug, name: fullTitle(article) }));
  return {
    period: range.period,
    complete: done,
    stats: summarise(rows, range, [...services, ...added.map((article) => ({ route: article.route, name: fullTitle(article) })), ...offers.map(({ route, name }) => ({ route, name: `صفحة هبوط ${name}` }))]),
    articles: articleStats(reads, written),
  };
}
