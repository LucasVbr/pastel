import type {StorybookConfig} from '@storybook/svelte-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  // Holds the favicon.
  staticDirs: ['../public'],
  // Not src/content: those pages belong to the Starlight site.
  stories: [
    '../src/*.mdx',
    '../src/{usage,foundations,components}/**/*.mdx',
    '../src/**/*.stories.svelte',
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Markdown tables need GitHub-flavored Markdown.
      options: {mdxPluginOptions: {mdxCompileOptions: {remarkPlugins: [remarkGfm]}}},
    },
  ],
  storySorts: [
    {
      order: [
        'Introduction',
        'Usage',
        ['Install & import', 'Tailwind 4', 'Themes', 'Font', 'Overriding styles'],
        'Foundations',
        ['Colors', 'Radii', 'Spaces', 'Typography', 'Borders & focus', 'Control heights'],
        'Components',
        [
          'Button',
          'Badge',
          'Card',
          'Field',
          'Textarea',
          'Select',
          'Checkbox',
          'Radio',
          'Switch',
          'Alert',
          'Toast',
          'Spinner',
          'Progress',
          'Dialog',
          'Menu',
          'Tooltip',
          'Avatar',
          'Link',
          'Separator',
          'Tabs',
          'Breadcrumb',
          'Pagination',
          'List',
          'Table',
        ],
      ],
    },
  ],
  // Keep light-dark() as is: lowering it for older browsers resolves every color once at
  // :root, which breaks data-theme on nested elements. Pastel needs these browsers anyway.
  viteFinal: (config) => ({
    ...config,
    build: {...config.build, cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5']},
  }),
};

export default config;
