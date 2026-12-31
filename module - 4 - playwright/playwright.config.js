// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
// These tests have their own projects below, so the browser projects skip them
const ownProjectTests = ['**/tests/admin/**', '**/tests/myinfo/**', '**/tests/parallel.spec.js','**/tests/advanced/02-cross-browser.spec.js'];

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Maximum workers for the whole run (1 on CI). Project limits below cannot go above this. */
  workers: process.env.CI ? 1 : 6,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://opensource-demo.orangehrmlive.com',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'admin',
      testMatch: '**/tests/admin/**/*.spec.js',
      workers: 2,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'myinfo',
      testMatch: '**/tests/myinfo/**/*.spec.js',
      workers: 4,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'parallel',
      testMatch: '**/tests/parallel.spec.js',
      workers: 6,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'chromium',
      testIgnore: ownProjectTests,
      use: { ...devices['Desktop Chrome']

        
       },

    },
    {
      name: 'cross-chromium',
      testMatch: '**/02-cross-browser.spec.js',
      use: { ...devices['Desktop Chrome'],
        channel: 'chrome'

        
       },

    },
    {
      name: 'cross-firefox',
      testMatch: '**/02-cross-browser.spec.js',
      use: { ...devices['Desktop Firefox'],
        channel : 'msedge'

        
       },

    },
    {
      name: 'cross-webkit',
      testMatch: '**/02-cross-browser.spec.js',
      use: { ...devices['Desktop Safari']
       },

    },

    {
      name: 'firefox',
      testIgnore: ownProjectTests,
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      testIgnore: ownProjectTests,
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

