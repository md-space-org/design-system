import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/browser',
  use: {
    channel: process.env.MD_UI_BROWSER || undefined,
    reducedMotion: 'reduce',
  },
  workers: 2,
  reporter: 'list',
})
