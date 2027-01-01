import { describe, expect, test } from "bun:test";
import bank from "@content/ask-sweed.json";
import { findAnswer, greeting, normalize, replyFor } from "./engine";

describe("اسأل سويد", () => {
  test("كل سؤال مكتوب، وكل صيغة ليه، بيرجعوا لإجابة من البنك", () => {
    const wrong: string[] = [];
    for (const question of bank.q) {
      if (findAnswer(question.q) !== question.i)
        wrong.push(`${question.i}: ${question.q}`);
    }
    expect(wrong).toEqual([]);
  });

  test("كل اختيار تحت أي إجابة بيوصل لحاجة موجودة", () => {
    const ids = new Set(bank.q.map((question) => question.i));
    for (const question of bank.q)
      for (const option of replyFor(question.i).options)
        if (option.to.startsWith("AQ"))
          expect(ids.has(option.to), `${question.i} ${option.label}`).toBe(
            true,
          );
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
