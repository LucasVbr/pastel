---
'@lucasvbr/pastel-css': minor
'@lucasvbr/pastel-svelte': minor
---

Add hints and errors to fields, and a textarea.

- CSS: `pastel-field` stacks a label, its control and a `pastel-hint` or a `pastel-error`; an input with `aria-invalid="true"` gets a red border; disabled inputs are dimmed. New `pastel-textarea`, with `--sm` and `--lg`.
- Svelte: `Field` takes `hint` and `error`, linked to the input with `aria-describedby`; `error` sets `aria-invalid`. New `Textarea`, which works like `Field`.

`Field` now renders a `<div class="pastel-field">` around the label and the input: if you placed the label and the input in a row yourself, lay out that `div` instead.
