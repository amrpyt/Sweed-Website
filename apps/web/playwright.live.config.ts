import { defineConfig, devices } from "@playwright/test";

/** فحص الموقع الحقيقي كل يوم. بيفتح ويقرا بس، وما بيبعتش أي طلب. */
export default defineConfig({
  testDir: "./tests/live",
  retries: 2,
  reporter: "line",
  timeout: 60_000,
  use: {
    ...devices["Pixel 7"],
    baseURL: process.env.LIVE_URL,
    /* لينكات المراجعة مقفولة بدخول Vercel. المفتاح ده بيفتحها للفحص بس، ومكانه أسرار GitHub. */
    extraHTTPHeaders: process.env.VERCEL_AUTOMATION_BYPASS_SECRET
      ? {
          "x-vercel-protection-bypass":
            process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
        }
      : undefined,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
  },
});
