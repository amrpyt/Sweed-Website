import { describe, expect, test } from "bun:test";
import bank from "@content/ask-sweed.json";
import { findAnswer, greeting, normalize, replyFor } from "./engine";

describe("اسأل سويد", () => {
  test("كل سؤال مكتوب، وكل صيغة ليه، بيرجعوا لإجابة من البنك", () => {
    const wrong: string[] = [];
    for (const { i, q, v } of bank.q)
      for (const text of [q, ...v.split("|")])
        if (findAnswer(text) !== i) wrong.push(`${i}: ${text}`);
    for (const { i, k } of bank.r)
      for (const text of k.split("|").filter(Boolean))
        if (findAnswer(text) !== i) wrong.push(`${i}: ${text}`);
    expect(wrong).toEqual([]);
  });

  test("كل اختيار تحت أي إجابة بيوصل لحاجة موجودة", () => {
    const ids = new Set(bank.q.map((question) => question.i));
    for (const question of bank.q)
      for (const { to, label } of replyFor(question.i).options)
        expect(
          ids.has(to) || /^(book|wa|catalog|[sp]:[a-z-]+)$/.test(to),
          `${question.i} ${label}`,
        ).toBe(true);
    for (const option of greeting.options)
      expect(ids.has(option.to)).toBe(true);
  });

  test("السؤال اللي مالوش إجابة بيروح لبني آدم", () => {
    const reply = replyFor(findAnswer("قططتي عيانة وعايز دكتور بيطري"));
    expect(
      reply.options.some(
        (option) => option.to === "wa" || option.to === "book",
      ),
    ).toBe(true);
  });

  test("الهمزات والتشكيل مش بيفرقوا", () => {
    expect(normalize("أَسعاركُم")).toBe(normalize("اسعاركم"));
  });
});
