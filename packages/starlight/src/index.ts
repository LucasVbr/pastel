import {fileURLToPath} from 'node:url';
import type {StarlightPlugin} from '@astrojs/starlight/types';

export type NavLink = {
  label: string;
  /** From the root of the site, without the language: `/guide/` */
  link: string;
  /** The label in other languages: `{fr: 'Démos'}` */
  translations?: Record<string, string>;
};

export type Options = {
  /** Links at the top of each page */
  nav?: NavLink[];
  /** The menu on the left. Without it, a small site only has the links at the top. On a phone, it is always in the menu. */
  sidebar?: boolean;
  /** Draws the ```mermaid blocks, with the colors of Pastel. Needs the `mermaid` package. */
  diagrams?: boolean;
};

// This file runs from dist/, and the others stay in src/: Astro builds them with the site
const file = (name: string) => fileURLToPath(new URL(`../src/${name}`, import.meta.url));

// The full path: with pnpm or Bun, a site can't find the dependencies of the theme by their name
const installed = (name: string) => fileURLToPath(import.meta.resolve(name));

/** Pastel for Starlight: its colors, its round shapes and its font, in light and dark */
export default function pastel({
  nav = [],
  sidebar = true,
  diagrams = false,
}: Options = {}): StarlightPlugin {
  return {
    name: 'pastel-starlight',
    hooks: {
      'i18n:setup'({injectTranslations}) {
        // "Overview" is often the title of a section too
        injectTranslations({
          en: {'tableOfContents.overview': 'Top'},
          fr: {
            'tableOfContents.overview': 'Haut de page',
            'pagefind.clear_search': 'Effacer',
            'pagefind.load_more': 'Plus de résultats',
            'pagefind.zero_results': 'Aucun résultat pour [SEARCH_TERM]',
            'pagefind.one_result': '[COUNT] résultat pour [SEARCH_TERM]',
            'pagefind.many_results': '[COUNT] résultats pour [SEARCH_TERM]',
            'pagefind.searching': 'Recherche de [SEARCH_TERM]…',
          },
        });
      },
      'config:setup'({config, updateConfig, addIntegration}) {
        updateConfig({
          customCss: [
            installed('@fontsource-variable/instrument-sans'),
            installed('@lucasvbr/pastel-tokens'),
            file('pastel.css'),
            ...(sidebar ? [] : [file('no-sidebar.css')]),
            ...(config.customCss ?? []),
          ],
          components: {
            Header: file('Header.astro'),
            LanguageSelect: file('LanguageSelect.astro'),
            ...config.components,
          },
          expressiveCode:
            config.expressiveCode === false
              ? false
              : {
                  themes: ['github-dark', 'github-light'],
                  styleOverrides: {
                    borderRadius: 'var(--pastel-radius-field)',
                    borderColor: 'var(--pastel-border)',
                    codeBackground: 'var(--pastel-surface)',
                    codeFontFamily: 'var(--sl-font-mono)',
                    codeFontSize: '0.9rem',
                    codePaddingBlock: '1rem',
                    codePaddingInline: '1.25rem',
                    frames: {
                      frameBoxShadowCssValue: 'none',
                      terminalBackground: 'var(--pastel-surface)',
                      terminalTitlebarBackground: 'var(--pastel-surface)',
                      terminalTitlebarBorderBottomColor: 'var(--pastel-border)',
                      editorTabBarBackground: 'var(--pastel-background)',
                    },
                  },
                  // A frame around each command says nothing more
                  defaultProps: {frame: 'none'},
                  ...(typeof config.expressiveCode === 'object' ? config.expressiveCode : {}),
                },
        });

        const id = 'virtual:pastel-starlight/nav';
        addIntegration({
          name: 'pastel-starlight',
          hooks: {
            'astro:config:setup'({updateConfig, injectScript}) {
              if (diagrams) injectScript('page', `import ${JSON.stringify(file('diagrams.ts'))};`);
              updateConfig({
                vite: {
                  plugins: [
                    {
                      name: 'pastel-starlight',
                      resolveId: (name: string) => (name === id ? `\0${id}` : undefined),
                      load: (name: string) =>
                        name === `\0${id}` ? `export default ${JSON.stringify(nav)}` : undefined,
                    },
                  ],
                },
              });
            },
          },
        });
      },
    },
  };
}
