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
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
  },
});
