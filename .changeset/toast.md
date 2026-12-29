---
'@lucasvbr/pastel-css': minor
'@lucasvbr/pastel-svelte': minor
---

Add toasts: `pastel-toaster` stacks alerts marked `pastel-toast` in the bottom corner. In Svelte, put `<Toaster />` once and call `toast()`, `toast.success()`, `toast.warning()`, `toast.danger()` or `dismissToast()` from anywhere. Toasts are announced without taking focus, last 5 seconds (a danger stays until closed), pause while hovered or focused, and close with Escape.
