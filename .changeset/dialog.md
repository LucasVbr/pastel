---
'@lucasvbr/pastel-css': minor
'@lucasvbr/pastel-svelte': minor
---

Add the dialog: `pastel-dialog` styles a native `<dialog>` opened with `showModal()`, with a title, a scrolling body, a row of actions and a dimmed page behind. In Svelte, `<Dialog title bind:open dismissible onclose actions>` closes with Escape, its × or a `<form method="dialog">`, and only closes on a click behind when `dismissible`.
