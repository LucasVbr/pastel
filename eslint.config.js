import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import ts from 'typescript-eslint';
import svelteConfig from './packages/svelte/svelte.config.js';

// No type-aware rules: the Svelte package builds with TypeScript 7, which
// typescript-eslint cannot load yet (it uses TypeScript 6 from the root).
export default ts.config(
  {ignores: ['**/dist/', '**/.astro/', '**/storybook-static/']},
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  prettier,
  svelte.configs.prettier,
  {languageOptions: {globals: {...globals.browser, ...globals.node}}},
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: {parser: ts.parser, extraFileExtensions: ['.svelte'], svelteConfig},
    },
  },
);
