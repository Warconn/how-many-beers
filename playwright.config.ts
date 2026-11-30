import { defineConfig, devices } from "@playwright/test";

const port = 3100;
export default defineConfig({
  testDir: "./e2e",
  testIgnore: ['**/offline/**','**/auth/**'],
  timeout: 30_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
    { name: "live-timing-iphone", testMatch: ["**/serving-suggestion.spec.ts","**/thanksgiving-walkthrough.spec.ts","**/planning-share.spec.ts","**/cooking-guidance-173.spec.ts","**/qa167-regressions.spec.ts","**/holding-handoff.spec.ts","**/guided-meal-order.spec.ts","**/parallel-cooking.spec.ts","**/home-next-action.spec.ts","**/fried-turkey-import.spec.ts","**/step-editor-minimal.spec.ts","**/history-activity.spec.ts","**/planning-backward-reflow.spec.ts","**/cook-journeys.spec.ts","**/imported-duration-ux.spec.ts","**/imported-timing.spec.ts","**/post-brisket.spec.ts","**/step-timing-cues.spec.ts","**/serving-first.spec.ts","**/physical-cooking.spec.ts","**/recipe-first.spec.ts","**/cancel-cook.spec.ts","**/whole-cook-duration.spec.ts","**/live-step-estimates.spec.ts","**/cooking-simplicity.spec.ts","**/template-estimates.spec.ts","**/live-cook-start.spec.ts","**/step-editing-ux.spec.ts","**/step-timing.spec.ts","**/recipe-details.spec.ts","**/planning-order.spec.ts","**/cooking-layout.spec.ts","**/flexible-order.spec.ts","**/design-system.spec.ts"], use: { ...devices["iPhone 13"] } },
  ],
  webServer: {
    command: `npm run dev -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { DEPLOY_TARGET: "cloudflare", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
