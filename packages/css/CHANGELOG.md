# @lucasvbr/pastel-css

## 0.5.0

### Minor Changes

- d6f8566: Add the dialog: `pastel-dialog` styles a native `<dialog>` opened with `showModal()`, with a title, a scrolling body, a row of actions and a dimmed page behind. In Svelte, `<Dialog title bind:open dismissible onclose actions>` closes with Escape, its × or a `<form method="dialog">`, and only closes on a click behind when `dismissible`.
- c7aeb94: Add the menu: `pastel-menu` styles a popover of actions, with `pastel-menu__item` (and `--danger`) and `pastel-menu__separator`; `pastel-anchor`, `pastel-menu--anchored` and `--pastel-anchor` place it under its button where the browser supports anchor positioning. In Svelte, `<Menu label>` with `<MenuItem>` and `<MenuSeparator>` handles the keyboard, gives focus back and stays inside the window.
- a118bc0: Add the tooltip: `pastel-tooltip` styles a short label in a manual popover, placed above its element with `pastel-tooltip--anchored` where the browser supports anchor positioning. In Svelte, `<Tooltip text placement>` shows it on hover (after a short pause) and on focus, hides it on Escape without closing a dialog around it, and keeps it inside the window.

## 0.4.0

### Minor Changes

- 9846009: Add the alert: `pastel-alert` shows a message in a tone (`info`, `success`, `warning`, `danger`) with a thick bar and a title in that tone's color. In Svelte, `<Alert tone title live dismissible bind:open>` announces itself only with `live` and can be closed and shown again.
- 8759b2c: Add the progress bar: `pastel-progress` styles a native `<progress>` as a thin track with its value in the accent, and a sliding band when it has no value (a pulse when the system asks for reduced motion). In Svelte, `<Progress label value max hint>`.
- 0f09937: Add the spinner: `pastel-spinner` is a turning ring in three sizes that pulses instead when the system asks for reduced motion. In Svelte, `<Spinner label size>` is a status named "Loading"; an empty `label` makes it decorative. Buttons now leave `--pastel-space-2` between an icon or a spinner and their text.
- 266fc6f: Add toasts: `pastel-toaster` stacks alerts marked `pastel-toast` in the bottom corner. In Svelte, put `<Toaster />` once and call `toast()`, `toast.success()`, `toast.warning()`, `toast.danger()` or `dismissToast()` from anywhere. Toasts are announced without taking focus, last 5 seconds (a danger stays until closed), pause while hovered or focused, and close with Escape.

## 0.3.0

### Minor Changes

- e41e408: Add the checkbox. In the new `choice.css`, `pastel-checkbox` draws a native checkbox from the tokens (checked, indeterminate, invalid, disabled) and `pastel-check` lines it up with its text. In Svelte, `<Checkbox label bind:checked bind:indeterminate>` takes a `hint` and an `error`.
- 3c5e265: Add hints and errors to fields, and a textarea.
  
  - CSS: `pastel-field` stacks a label, its control and a `pastel-hint` or a `pastel-error`; an input with `aria-invalid="true"` gets a red border; disabled inputs are dimmed. New `pastel-textarea`, with `--sm` and `--lg`.
  - Svelte: `Field` takes `hint` and `error`, linked to the input with `aria-describedby`; `error` sets `aria-invalid`. New `Textarea`, which works like `Field`.
  
  `Field` now renders a `<div class="pastel-field">` around the label and the input: if you placed the label and the input in a row yourself, lay out that `div` instead.
- ad1ae84: Add radio buttons. `pastel-radio` draws a native radio from the tokens, and `pastel-fieldset` groups the options under a `pastel-label` legend. In Svelte, `<RadioGroup legend bind:value>` holds `<Radio value label>` children, shares a generated `name`, disables every radio with `disabled`, and takes a `hint` and an `error` (set on the group as `aria-invalid`).
- 6e63c09: Add the select: `pastel-select` styles a native `<select>` like the other fields, with an arrow drawn in the text color and `--sm` / `--lg` sizes. In Svelte, `<Select label bind:value>` takes its `<option>` elements as children, and a `hint`, an `error` and a `size` like `Field`.
- f6080c6: Add the switch: `pastel-switch` draws a checkbox with `role="switch"` as a track and a knob that slides (not when the system asks for reduced motion). In Svelte, `<Switch label bind:checked>` takes a `hint` and an `error`.

## 0.2.0

### Minor Changes

- c6a6fe4: Add the avatar: a picture in a circle, with initials when there is no picture or it fails to load. `size` is `sm`, `md` or `lg`, the heights of the controls; set `--pastel-avatar-size` on the avatar for any other size. In Svelte, `<Avatar src alt initials size />` switches to the initials on its own.
- 84d3d57: Add the icon button: `pastel-button--icon`, or `<Button icon aria-label="…">` in Svelte, shows only an icon in a circle at the control height, in every variant and size. In Svelte, TypeScript requires the `aria-label`.

## 0.1.1

### Patch Changes

- Updated dependencies [aedb6b5]
  - @lucasvbr/pastel-tokens@0.2.0
