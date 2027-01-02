import { expect, test } from "bun:test";
import { countedMostRead, ENOUGH } from "./most-read";

test("الأكثر قراءة من الأرقام لما تكفي بس، ومن المقالات الظاهرة", () => {
  const shown = ["a", "b", "c", "d", "e"];
  const reads = shown.map((slug, i) => ({ slug, count: ENOUGH.reads + i }));
  expect(countedMostRead(shown, [])).toBeUndefined();
  expect(countedMostRead(shown, reads)).toEqual(["e", "d", "c", "b"]);
  expect(countedMostRead(["a", "b", "c", "d"], reads)).toEqual([
    "d",
    "c",
    "b",
    "a",
  ]);
  expect(countedMostRead(["a", "b", "c"], reads)).toBeUndefined();
  expect(
    countedMostRead(
      shown,
      reads.map((row, i) => (i < 2 ? { ...row, count: 19 } : row)),
    ),
  ).toBeUndefined();
});
