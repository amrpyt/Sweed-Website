import { defineConfig } from "vitest/config";

/* اختبارات القاعدة بس. باقي الاختبارات بتشتغل بـ bun test. */
export default defineConfig({
  test: {
    environment: "edge-runtime",
    include: ["convex/**/*.test.ts"],
    server: { deps: { inline: ["convex-test", "@convex-dev/better-auth"] } },
  },
});
