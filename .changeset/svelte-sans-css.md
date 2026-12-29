---
'@lucasvbr/pastel-svelte': minor
---

The package no longer imports the Pastel tokens and styles: import `@lucasvbr/pastel-tokens` and `@lucasvbr/pastel-css` once in your app's CSS, before any component. Loading them from the components made them load a second time, after the app's CSS, which overrode its variables (the font, for example) and its layer order.
