import { defineConfig } from '@playwright/test';

/** Checks the built Storybook. Run `npm run build-storybook` first. */
export default defineConfig({
  testDir: 'tests/storybook',
  fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:6007', viewport: { width: 1280, height: 900 } },
  webServer: { command: 'npx vite preview --outDir storybook-static --config vite.demo.config.ts --host 127.0.0.1 --port 6007 --strictPort', url: 'http://127.0.0.1:6007/index.json', reuseExistingServer: !process.env.CI },
});
