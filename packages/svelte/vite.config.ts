import {svelte} from '@sveltejs/vite-plugin-svelte';
import {svelteTesting} from '@testing-library/svelte/vite';
import {playwright} from '@vitest/browser-playwright';
import {defineConfig} from 'vitest/config';

export default defineConfig({
  // svelteTesting() picks Svelte's client build and cleans the DOM after each test.
  plugins: [svelte(), svelteTesting()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          setupFiles: ['@testing-library/svelte/vitest'],
          environment: 'jsdom',
          include: ['test/**/*.test.ts'],
          exclude: ['test/**/*.browser.test.ts', 'test/**/*.server.test.ts'],
        },
      },
      {
        // Server rendering, with Svelte's server build: no svelteTesting() here.
        extends: false,
        plugins: [svelte()],
        test: {
          name: 'server',
          environment: 'node',
          include: ['test/**/*.server.test.ts'],
        },
      },
      {
        // Modals, popovers, focus and layout: what jsdom does not have.
        extends: true,
        resolve: {conditions: ['browser']},
        test: {
          name: 'browser',
          setupFiles: ['@testing-library/svelte/vitest'],
          include: ['test/**/*.browser.test.ts'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{browser: 'chromium'}],
          },
        },
      },
    ],
  },
});
