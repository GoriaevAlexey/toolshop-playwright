import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,      // fail CI if someone left test.only
  retries: process.env.CI ? 2 : 0,   // retry only in CI to absorb network flakiness
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: ENV.baseUrl,
    testIdAttribute: 'data-test',     // Toolshop uses data-test="..." attributes
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // API tests: no browser needed, fast
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: ENV.apiUrl },
    },
    // UI + hybrid tests in three browser engines
    {
      name: 'chromium',
      testIgnore: /tests[\\/]api[\\/]/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testIgnore: /tests[\\/]api[\\/]/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: /tests[\\/]api[\\/]/,
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
