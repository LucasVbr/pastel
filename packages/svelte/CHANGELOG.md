# @lucasvbr/pastel-svelte

## 0.7.0

### Minor Changes

- d31980c: Add the breadcrumb and the pagination. `pastel-breadcrumb` shows the pages above the current one, with drawn slashes that are not read. `pastel-pagination` lines up links to the pages, marks the current one and dims Previous or Next at an end. In Svelte, `<Breadcrumb items>` and `<Pagination page count href>`, which always shows seven items past seven pages so the bar keeps its width.
- a699c16: Add the link and the separator. `pastel-link` underlines a text link in the accent color (`--muted` in the text color) and can mark a link that opens in a new tab. `pastel-separator` draws a line between two parts, vertical or with a short label such as "or". In Svelte, `<Link href muted external>` and `<Separator orientation label>`; `MenuSeparator` now also has `pastel-separator`.
- 4887e38: Add the list. `pastel-list` lines up rows of the same kind, with a title, a description, and room before and after for an avatar, a badge or a button; a row can be one link. In Svelte, `<List>` and `<ListItem title description href start end>`.
- 797fb17: Add the table. `pastel-table` styles a table in small text with thin lines, a caption above it, numbers lined up at the end with `pastel-table__num`, and a compact variant; `pastel-table-scroll` scrolls a wide table sideways instead of widening the page. In Svelte, `<Table caption compact>` around your rows.
- 7990651: Add the tabs. `pastel-tabs` styles a row of tabs over the panel of the chosen one, and scrolls the row when it is long. In Svelte, `<Tabs bind:value>`, `<TabList label>`, `<Tab value disabled>` and `<TabPanel value>`: the arrow keys, Home and End choose a tab (reversed right to left), and without a value the first tab that can be chosen is, also on the server.

### Patch Changes

- d50716e: Navigation fixes before release: a `Tabs` value that names no tab, or a disabled or removed one, falls back to the first tab that can be chosen, so a tab can always be reached with the keyboard; `onclick` on `Tab` and `onkeydown` on `TabList` are called; `Pagination` shows the first page for a page that is not a number; an external `Link` keeps a `rel` of its own; a `Breadcrumb` item above without `href` is text, not a link.
- 7ce7302: Overlay fixes. `Menu` passes other attributes to its button, so a `Tooltip` can go on an icon menu. A `Tooltip` shows again when focus comes back to its element as a menu or dialog closes, instead of throwing. `Dialog` calls an `onclick` of its own. Toasts no longer show inside the dialog's box while it opens.
- Updated dependencies [d31980c]
- Updated dependencies [a699c16]
- Updated dependencies [4887e38]
- Updated dependencies [7ce7302]
- Updated dependencies [797fb17]
- Updated dependencies [7990651]
  - @lucasvbr/pastel-css@0.6.0

## 0.6.0

### Minor Changes

- d6f8566: Add the dialog: `pastel-dialog` styles a native `<dialog>` opened with `showModal()`, with a title, a scrolling body, a row of actions and a dimmed page behind. In Svelte, `<Dialog title bind:open dismissible onclose actions>` closes with Escape, its × or a `<form method="dialog">`, and only closes on a click behind when `dismissible`.
- c7aeb94: Add the menu: `pastel-menu` styles a popover of actions, with `pastel-menu__item` (and `--danger`) and `pastel-menu__separator`; `pastel-anchor`, `pastel-menu--anchored` and `--pastel-anchor` place it under its button where the browser supports anchor positioning. In Svelte, `<Menu label>` with `<MenuItem>` and `<MenuSeparator>` handles the keyboard, gives focus back and stays inside the window.
- c909832: Toasts stay usable over a dialog: while a `Dialog` is open, it shows the toasts itself (a modal makes the rest of the page inert), and the page's `Toaster` holds them back with their time stopped. Also fixes `toast()` called from an effect, which made the effect run again and again.
- a118bc0: Add the tooltip: `pastel-tooltip` styles a short label in a manual popover, placed above its element with `pastel-tooltip--anchored` where the browser supports anchor positioning. In Svelte, `<Tooltip text placement>` shows it on hover (after a short pause) and on focus, hides it on Escape without closing a dialog around it, and keeps it inside the window.

### Patch Changes

- Updated dependencies [d6f8566]
- Updated dependencies [c7aeb94]
- Updated dependencies [a118bc0]
  - @lucasvbr/pastel-css@0.5.0

## 0.5.0

### Minor Changes

- 9846009: Add the alert: `pastel-alert` shows a message in a tone (`info`, `success`, `warning`, `danger`) with a thick bar and a title in that tone's color. In Svelte, `<Alert tone title live dismissible bind:open>` announces itself only with `live` and can be closed and shown again.
- 8759b2c: Add the progress bar: `pastel-progress` styles a native `<progress>` as a thin track with its value in the accent, and a sliding band when it has no value (a pulse when the system asks for reduced motion). In Svelte, `<Progress label value max hint>`.
- 0f09937: Add the spinner: `pastel-spinner` is a turning ring in three sizes that pulses instead when the system asks for reduced motion. In Svelte, `<Spinner label size>` is a status named "Loading"; an empty `label` makes it decorative. Buttons now leave `--pastel-space-2` between an icon or a spinner and their text.
- 266fc6f: Add toasts: `pastel-toaster` stacks alerts marked `pastel-toast` in the bottom corner. In Svelte, put `<Toaster />` once and call `toast()`, `toast.success()`, `toast.warning()`, `toast.danger()` or `dismissToast()` from anywhere. Toasts are announced without taking focus, last 5 seconds (a danger stays until closed), pause while hovered or focused, and close with Escape.

### Patch Changes

- Updated dependencies [9846009]
- Updated dependencies [8759b2c]
- Updated dependencies [0f09937]
- Updated dependencies [266fc6f]
  - @lucasvbr/pastel-css@0.4.0

## 0.4.0

### Minor Changes

- e41e408: Add the checkbox. In the new `choice.css`, `pastel-checkbox` draws a native checkbox from the tokens (checked, indeterminate, invalid, disabled) and `pastel-check` lines it up with its text. In Svelte, `<Checkbox label bind:checked bind:indeterminate>` takes a `hint` and an `error`.
- 3c5e265: Add hints and errors to fields, and a textarea.
  
  - CSS: `pastel-field` stacks a label, its control and a `pastel-hint` or a `pastel-error`; an input with `aria-invalid="true"` gets a red border; disabled inputs are dimmed. New `pastel-textarea`, with `--sm` and `--lg`.
  - Svelte: `Field` takes `hint` and `error`, linked to the input with `aria-describedby`; `error` sets `aria-invalid`. New `Textarea`, which works like `Field`.
  
  `Field` now renders a `<div class="pastel-field">` around the label and the input: if you placed the label and the input in a row yourself, lay out that `div` instead.
- ad1ae84: Add radio buttons. `pastel-radio` draws a native radio from the tokens, and `pastel-fieldset` groups the options under a `pastel-label` legend. In Svelte, `<RadioGroup legend bind:value>` holds `<Radio value label>` children, shares a generated `name`, disables every radio with `disabled`, and takes a `hint` and an `error` (set on the group as `aria-invalid`).
- 6e63c09: Add the select: `pastel-select` styles a native `<select>` like the other fields, with an arrow drawn in the text color and `--sm` / `--lg` sizes. In Svelte, `<Select label bind:value>` takes its `<option>` elements as children, and a `hint`, an `error` and a `size` like `Field`.
- f6080c6: Add the switch: `pastel-switch` draws a checkbox with `role="switch"` as a track and a knob that slides (not when the system asks for reduced motion). In Svelte, `<Switch label bind:checked>` takes a `hint` and an `error`.

### Patch Changes

- Updated dependencies [e41e408]
- Updated dependencies [3c5e265]
- Updated dependencies [ad1ae84]
- Updated dependencies [6e63c09]
- Updated dependencies [f6080c6]
  - @lucasvbr/pastel-css@0.3.0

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
