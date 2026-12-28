import type {StorybookConfig} from '@storybook/svelte-vite';

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.svelte'],
  addons: ['@storybook/addon-docs'],
  // Keep light-dark() as is: lowering it for older browsers resolves every color once at
  // :root, which breaks data-theme on nested elements. Pastel needs these browsers anyway.
  viteFinal: (config) => ({
    ...config,
    build: {...config.build, cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5']},
  }),
};

export default config;
