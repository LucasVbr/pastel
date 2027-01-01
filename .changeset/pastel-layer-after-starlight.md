---
'@lucasvbr/pastel-starlight': patch
---

The layer of Pastel's components now comes after Starlight's layers. A page that shows a `pastel-button` or another class of `@lucasvbr/pastel-css` got Starlight's reset on it, `button {font: inherit}`, which gave the button the size and weight of the text around it.
