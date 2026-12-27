import { defineConfig, devices } from '@playwright/test'
import { testEnv } from './e2e/env.js'

export default defineConfig({
  testDir: './e2e',
  globalSetup: './e2e/global-setup.js',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'node server.js',
      cwd: 'backend',
      url: 'http://localhost:3000/api/memos', // a 401 still counts as "up"
      env: testEnv, // points the backend at memo_test
      reuseExistingServer: false,
    },
    {
      command: 'npm run dev',
      cwd: 'frontend',
      url: 'http://localhost:5173',
      reuseExistingServer: true, // the frontend only serves the UI, so reusing it is harmless
    },
  ],
})
