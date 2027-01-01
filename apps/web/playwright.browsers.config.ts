import { defineConfig, devices } from "@playwright/test";

/** نفس اختبارات الصفحات والفورمين على محرك سفاري وآيفون وفايرفوكس. إيدج بنفس محرك كروم. */
export default defineConfig({
  testDir: "./tests/smoke",
  testIgnore: /quality\.spec\.ts/,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: { baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000" },
  projects: [
    { name: "safari", use: { ...devices["Desktop Safari"] } },
    { name: "iphone", use: { ...devices["iPhone 14"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  ],
});
