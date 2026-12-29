---
'@lucasvbr/pastel-svelte': patch
---

Navigation fixes before release: a `Tabs` value that names no tab, or a disabled or removed one, falls back to the first tab that can be chosen, so a tab can always be reached with the keyboard; `onclick` on `Tab` and `onkeydown` on `TabList` are called; `Pagination` shows the first page for a page that is not a number; an external `Link` keeps a `rel` of its own; a `Breadcrumb` item above without `href` is text, not a link.
