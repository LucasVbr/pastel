# @lucasvbr/pastel-starlight

The colors, round shapes and font of Pastel https://github.com/LucasVbr/pastel, as a theme for [Starlight](https://starlight.astro.build).

## Install

    npm install @lucasvbr/pastel-starlight

Add it to the plugins of Starlight, in `astro.config.mjs`:

```js
import starlight from '@astrojs/starlight';
import pastel from '@lucasvbr/pastel-starlight';
import {defineConfig} from 'astro/config';

export default defineConfig({
  integrations: [starlight({title: 'My project', plugins: [pastel()]})],
});
```

The tokens and the font (Instrument Sans) come with it. Light and dark follow the choice of the reader in Starlight's menu.

## Options

| Option     | Default | Description                                                                   |
| ---------- | ------- | ----------------------------------------------------------------------------- |
| `nav`      | `[]`    | Links at the top of each page                                                 |
| `sidebar`  | `true`  | `false` hides the menu on the left on wide screens, for a site of a few pages |
| `diagrams` | `false` | Draws the `mermaid` code blocks. Run `npm install mermaid` first              |

```js
pastel({
  nav: [
    {label: 'Guide', link: '/guide/'},
    {label: 'Demos', translations: {fr: 'Démos'}, link: '/demos/'},
  ],
  sidebar: false,
  diagrams: true,
});
```

The links start from the root of the site, without its `base` nor the language: the theme adds both. On a phone, they are not shown: keep the same pages in Starlight's `sidebar`, which becomes the menu.

With two languages, the menu of languages is a link to the other one.

## Change something

Your own `customCss` comes after the theme. Change the tokens to change the colors everywhere:

```css
:root {
  --pastel-accent: light-dark(#6b4f9e, #c3b1e8);
}
```

Your own `components` also win over the ones of the theme (`Header` and `LanguageSelect`).
