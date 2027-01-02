import { describe, expect, test } from "bun:test";
import { areDraftPagesOpen } from "./draft-pages";

describe("pages waiting for the owner", () => {
  test("open on the review link", () => {
    expect(areDraftPagesOpen({ VERCEL_ENV: "preview" })).toBe(true);
    expect(areDraftPagesOpen({})).toBe(true);
  });

  test("closed on the public site until the setting says true", () => {
    expect(areDraftPagesOpen({ VERCEL_ENV: "production" })).toBe(false);
    expect(areDraftPagesOpen({ VERCEL_ENV: "production", SHOW_DRAFT_PAGES: "" })).toBe(false);
    expect(areDraftPagesOpen({ VERCEL_ENV: "production", SHOW_DRAFT_PAGES: "true" })).toBe(true);
    expect(areDraftPagesOpen({ VERCEL_ENV: "preview", SHOW_DRAFT_PAGES: "false" })).toBe(false);
  });
});
