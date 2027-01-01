import starlight from '@astrojs/starlight';
import pastel from '@lucasvbr/pastel-starlight';
import {defineConfig} from 'astro/config';

export default defineConfig({
  base: '/docs',
  integrations: [
    starlight({
      title: 'Test',
      locales: {root: {label: 'English', lang: 'en'}, fr: {label: 'Français', lang: 'fr'}},
      customCss: ['./src/site.css'],
      plugins: [
        pastel({
          nav: [{label: 'Guide', translations: {fr: 'Le guide'}, link: '/guide/'}],
          sidebar: false,
          diagrams: true,
        }),
      ],
    }),
  ],
});
