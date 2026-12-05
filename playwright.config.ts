import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const requestedBrowser = process.env.BROWSER ?? 'chromium';
const authFile = path.join(__dirname, '.auth', 'user.json');
let browserName: 'chromium' | 'firefox' | 'webkit';

switch (requestedBrowser) {
  case 'chromium':
  case 'firefox':
  case 'webkit':
    browserName = requestedBrowser;
    break;
  default:
    throw new Error(
      `Unsupported BROWSER value "${requestedBrowser}". Use chromium, firefox, or webkit.`,
    );
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  expect: {
    timeout: 20_000,
  },
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    browserName,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'auth-setup',
      testDir: '.',
      testMatch: /auth\.setup\.ts/,
      use: { browserName },
    },
    {
      name: 'unauthenticated',
      testMatch: [
        /login\.spec\.ts/,
        /performance-user\.spec\.ts/,
        /data-comparison\.spec\.ts/,
      ],
      use: {
        browserName,
        storageState: { cookies: [], origins: [] },
      },
    },
    {
      name: 'authenticated',
      testMatch: [/sorting\.spec\.ts/, /checkout\.spec\.ts/],
      dependencies: ['auth-setup'],
      use: {
        browserName,
        storageState: authFile,
      },
    },
  ],
});
