# @lucasvbr/pastel-css

## 0.2.0

### Minor Changes

- c6a6fe4: Add the avatar: a picture in a circle, with initials when there is no picture or it fails to load. `size` is `sm`, `md` or `lg`, the heights of the controls; set `--pastel-avatar-size` on the avatar for any other size. In Svelte, `<Avatar src alt initials size />` switches to the initials on its own.
- 84d3d57: Add the icon button: `pastel-button--icon`, or `<Button icon aria-label="…">` in Svelte, shows only an icon in a circle at the control height, in every variant and size. In Svelte, TypeScript requires the `aria-label`.

## 0.1.1

### Patch Changes

- Updated dependencies [aedb6b5]
  - @lucasvbr/pastel-tokens@0.2.0
