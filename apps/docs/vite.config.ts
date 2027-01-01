import {svelte} from '@sveltejs/vite-plugin-svelte';
import {svelteTesting} from '@testing-library/svelte/vite';
import {defineConfig} from 'vitest/config';

// Vitest only: Storybook has its own Vite setup in .storybook/main.ts.
export default defineConfig({
  plugins: [svelte(), svelteTesting()],
  test: {
    environment: 'jsdom',
    include: ['test/**/*.test.ts'],
    exclude: [
      'test/build.test.ts',
      'test/site.test.ts',
      'test/browser.test.ts',
      'test/redirects.test.ts',
    ],
  },
});
