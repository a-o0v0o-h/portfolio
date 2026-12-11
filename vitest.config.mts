import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    // テストを書くまでは 0 件でも npm run check を通す
    passWithNoTests: true,
    restoreMocks: true,
    unstubEnvs: true,
  },
});
