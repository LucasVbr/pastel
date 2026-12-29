---
'@lucasvbr/pastel-css': patch
'@lucasvbr/pastel-svelte': patch
---

Overlay fixes. `Menu` passes other attributes to its button, so a `Tooltip` can go on an icon menu. A `Tooltip` shows again when focus comes back to its element as a menu or dialog closes, instead of throwing. `Dialog` calls an `onclick` of its own. Toasts no longer show inside the dialog's box while it opens.
