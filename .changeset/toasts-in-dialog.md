---
'@lucasvbr/pastel-svelte': minor
---

Toasts stay usable over a dialog: while a `Dialog` is open, it shows the toasts itself (a modal makes the rest of the page inert), and the page's `Toaster` holds them back with their time stopped. Also fixes `toast()` called from an effect, which made the effect run again and again.
