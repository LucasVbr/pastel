---
'@lucasvbr/pastel-css': minor
'@lucasvbr/pastel-svelte': minor
---

Add radio buttons. `pastel-radio` draws a native radio from the tokens, and `pastel-fieldset` groups the options under a `pastel-label` legend. In Svelte, `<RadioGroup legend bind:value>` holds `<Radio value label>` children, shares a generated `name`, disables every radio with `disabled`, and takes a `hint` and an `error` (set on the group as `aria-invalid`).
