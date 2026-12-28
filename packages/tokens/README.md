# @lucasvbr/pastel-tokens

The colors, corners, spacing and type of [Pastel](https://github.com/LucasVbr/pastel), as CSS variables.

## With plain CSS

```css
@import '@lucasvbr/pastel-tokens';

.card {
  background: var(--pastel-surface);
  border-radius: var(--pastel-radius-card);
}
```

## With Tailwind 4

```css
@import 'tailwindcss';
@import '@lucasvbr/pastel-tokens/tailwind.css';
```

```html
<div class="bg-surface text-ink rounded-card border border-border">…</div>
```

## Themes

The theme follows the system. To force one, put `data-theme="dark"` or the `dark` class on `<html>` (or `light`).

Colors use [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/color_value/light-dark), so browsers older than mid-2024 are not supported.

## Font

Pastel is designed for [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans). The package does not include it: without it, the system font is used.
