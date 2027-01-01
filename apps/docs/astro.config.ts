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
      // The Foundations and Components groups join the sidebar with their pages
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
      ],
      customCss: ['@lucasvbr/pastel-css', './src/styles/docs.css'],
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
