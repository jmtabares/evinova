import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const testEnv = process.env.TEST_ENV ?? 'all';

if (testEnv === 'ui' || testEnv === 'all') {
  dotenv.config({ path: '.env.ui' });
}

if (testEnv === 'api' || testEnv === 'all') {
  dotenv.config({ path: '.env.api' });
}

export default defineConfig({
  globalTimeout: 10 * 20 * 1000,
  timeout: 20 * 1000,
  testDir: './tests',
  fullyParallel: true,
  workers: !!process.env.CI ? 4:4,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.UI_BASE_URL,
    headless: true,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
