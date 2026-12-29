# @lucasvbr/pastel-svelte

## 0.3.0

### Minor Changes

- c6a6fe4: Add the avatar: a picture in a circle, with initials when there is no picture or it fails to load. `size` is `sm`, `md` or `lg`, the heights of the controls; set `--pastel-avatar-size` on the avatar for any other size. In Svelte, `<Avatar src alt initials size />` switches to the initials on its own.
- 84d3d57: Add the icon button: `pastel-button--icon`, or `<Button icon aria-label="…">` in Svelte, shows only an icon in a circle at the control height, in every variant and size. In Svelte, TypeScript requires the `aria-label`.

### Patch Changes

- Updated dependencies [c6a6fe4]
- Updated dependencies [84d3d57]
  - @lucasvbr/pastel-css@0.2.0

## 0.2.0

### Minor Changes

- 4a3becb: The package no longer imports the Pastel tokens and styles: import `@lucasvbr/pastel-tokens` and `@lucasvbr/pastel-css` once in your app's CSS, before any component. Loading them from the components made them load a second time, after the app's CSS, which overrode its variables (the font, for example) and its layer order.
