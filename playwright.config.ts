import { defineConfig } from '@playwright/test'
import { resolve } from 'node:path'

process.env.PLAYWRIGHT_BROWSERS_PATH = resolve('.local/browsers')
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:4173' },
  globalSetup: './tests/server.ts',
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
})
