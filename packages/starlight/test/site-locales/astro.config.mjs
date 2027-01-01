import starlight from '@astrojs/starlight';
import pastel from '@lucasvbr/pastel-starlight';
import {defineConfig} from 'astro/config';

// Each language has its prefix, /docs/en/ and /docs/fr/: no root locale
export default defineConfig({
  base: '/docs',
  integrations: [
    starlight({
      title: 'Test',
      defaultLocale: 'en',
      locales: {en: {label: 'English', lang: 'en'}, fr: {label: 'Français', lang: 'fr'}},
      plugins: [pastel({sidebar: false})],
    }),
  ],
});
