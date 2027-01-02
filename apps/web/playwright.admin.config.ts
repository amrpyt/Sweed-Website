import { defineConfig, devices } from "@playwright/test";

/**
 * تجربة الطلبات ولوحة الإدارة في متصفح، على سيرفر القاعدة المحلي. محتاجة npx next build الأول.
 */
const key = "test-server-key-0123456789-0123456789";
const backend = "http://localhost:3210";
const site = "http://localhost:3120";

export default defineConfig({
  testDir: "./tests/admin",
  workers: 1,
  reporter: "line",
  timeout: 30_000,
  expect: { timeout: 8_000 },
  use: {
    ...devices["Desktop Chrome"],
    baseURL: site,
    timezoneId: "Africa/Cairo",
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
  },
  webServer: [
    {
      command: "node tests/backend/server.mjs",
      url: `${backend}/api/auth/get-session`,
      env: { BACKEND_PORT: "3210", BACKEND_SITE: site },
    },
    {
      command: "npx next start -p 3120",
      url: site,
      env: { NEXT_PUBLIC_CONVEX_URL: backend, NEXT_PUBLIC_CONVEX_SITE_URL: backend, SITE_SERVER_KEY: key, CRM_INBOUND_TOKEN: "crm-token-0123456789-0123456789-01" },
    },
  ],
});
