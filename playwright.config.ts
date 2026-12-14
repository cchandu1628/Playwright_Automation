import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Test files location
  testDir: "./tests",

  // Run test files in parallel
  fullyParallel: true,

  // Prevent test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 1 : undefined,

  // HTML report
  reporter: [
    ["list"],
    ["html"],
    ["allure-playwright", { outputFolder: "allure-results" }],
  ],

  // Global settings
  use: {
    // Base URL
    baseURL: "https://www.saucedemo.com/",

    // Browser settings
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",

    // Browser viewport
    viewport: { width: 1920, height: 1080 },

    // Action and navigation timeouts
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  // Browser projects
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },

    // Firefox
    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"] },
    // },

    // WebKit
    // {
    //   name: "webkit",
    //   use: { ...devices["Desktop Safari"] },
    // },

    // Microsoft Edge
    // {
    //   name: "msedge",
    //   use: {
    //     ...devices["Desktop Edge"],
    //     channel: "msedge",
    //   },
    // },
  ],

  // Test execution timeout
  timeout: 30000,

  // Expect assertion timeout
  expect: {
    timeout: 5000,
  },
});
