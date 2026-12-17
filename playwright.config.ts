import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  retries: 3,
  expect: {
    timeout: 15000,
  },
  fullyParallel: true,
  webServer: {
    command: 'node node_modules/serve/build/main.js -l 9000 -S fcitx5-online',
    port: 9000,
    reuseExistingServer: true,
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      use: { browserName: 'webkit' },
    },
  ],
})
