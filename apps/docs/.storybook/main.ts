import type {StorybookConfig} from '@storybook/svelte-vite';

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.svelte'],
  addons: ['@storybook/addon-docs'],
};

export default config;
