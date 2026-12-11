import { defineConfig, devices } from '@playwright/test';

const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  reporter: isCi ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'pc', use: devices['Desktop Chrome'] },
    // iPhone の端末は WebKit で動くため、Chromium だけで済む Android の端末でスマホの幅を見る
    { name: 'sp', use: devices['Pixel 7'] },
  ],
  webServer: {
    // CI はビルドしたものを、手元は開発用のサーバーを使う
    command: isCi ? 'npm run start' : 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !isCi,
  },
});
