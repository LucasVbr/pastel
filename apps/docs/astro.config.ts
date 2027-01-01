import starlight from '@astrojs/starlight';
import svelte from '@astrojs/svelte';
import pastel from '@lucasvbr/pastel-starlight';
import elixirHeex from '@shikijs/langs/elixir-heex';
import {defineConfig} from 'astro/config';

export default defineConfig({
  site: 'https://projects.lucasvbr.dev',
  base: '/pastel',
  trailingSlash: 'always',
  integrations: [
    svelte(),
    starlight({
      title: 'Pastel',
      favicon: '/favicon.svg',
      social: [{icon: 'github', label: 'GitHub', href: 'https://github.com/LucasVbr/pastel'}],
      // Each component joins the Components group with its page
      sidebar: [
        {label: 'Introduction', slug: ''},
        {
          label: 'Usage',
          items: [
            {label: 'Install & import', slug: 'usage/install'},
            {label: 'Tailwind 4', slug: 'usage/tailwind'},
            {label: 'Themes', slug: 'usage/themes'},
            {label: 'Font', slug: 'usage/font'},
            {label: 'Overriding styles', slug: 'usage/overriding'},
          ],
        },
        {
          label: 'Foundations',
          items: [
            {label: 'Colors', slug: 'foundations/colors'},
            {label: 'Radii', slug: 'foundations/radii'},
            {label: 'Spaces', slug: 'foundations/spaces'},
            {label: 'Typography', slug: 'foundations/typography'},
            {label: 'Borders & focus', slug: 'foundations/borders-focus'},
            {label: 'Control heights', slug: 'foundations/control-heights'},
          ],
        },
        {
          label: 'Components',
          items: [
            {label: 'Button', slug: 'components/button'},
            {label: 'Badge', slug: 'components/badge'},
            {label: 'Card', slug: 'components/card'},
            {label: 'Field', slug: 'components/field'},
            {label: 'Textarea', slug: 'components/textarea'},
            {label: 'Select', slug: 'components/select'},
            {label: 'Checkbox', slug: 'components/checkbox'},
            {label: 'Radio', slug: 'components/radio'},
            {label: 'Switch', slug: 'components/switch'},
            {label: 'Alert', slug: 'components/alert'},
            {label: 'Toast', slug: 'components/toast'},
            {label: 'Spinner', slug: 'components/spinner'},
            {label: 'Progress', slug: 'components/progress'},
            {label: 'Dialog', slug: 'components/dialog'},
            {label: 'Menu', slug: 'components/menu'},
            {label: 'Tooltip', slug: 'components/tooltip'},
            {label: 'Avatar', slug: 'components/avatar'},
            {label: 'Link', slug: 'components/link'},
            {label: 'Separator', slug: 'components/separator'},
            {label: 'Tabs', slug: 'components/tabs'},
            {label: 'Breadcrumb', slug: 'components/breadcrumb'},
            {label: 'Pagination', slug: 'components/pagination'},
            {label: 'List', slug: 'components/list'},
            {label: 'Table', slug: 'components/table'},
          ],
        },
      ],
      customCss: [
        './src/styles/layers.css',
        // The static faces of Instrument Sans, which --pastel-font-sans names first
        '@fontsource/instrument-sans/400.css',
        '@fontsource/instrument-sans/500.css',
        '@fontsource/instrument-sans/600.css',
        '@lucasvbr/pastel-css',
        './src/styles/docs.css',
      ],
      plugins: [pastel({sidebar: true})],
      // The Svelte grammar embeds this language: without it, Shiki warns
      expressiveCode: {shiki: {langs: [elixirHeex]}},
      credits: false,
    }),
  ],
  // Keep light-dark() as is: lowering it for older browsers resolves every color once at
  // :root, which breaks data-theme on nested elements. Pastel needs these browsers anyway.
  vite: {build: {cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5']}},
});
