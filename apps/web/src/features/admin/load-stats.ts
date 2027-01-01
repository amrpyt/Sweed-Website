import "server-only";
import { api } from "../../../convex/_generated/api";
import { publishedServices } from "@/features/content/published";
import { backend } from "./session";
import { readRange, startsAt, summarise, type StatRow } from "./stats";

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
  return { period: range.period, complete: done, stats: summarise(rows, range, await publishedServices().catch(() => [])) };
}
