# Pastel

A quiet, rounded design system. Its blue comes from woad (*pastel* in French), the plant that made Toulouse rich.

| Package                                | Content                              |
|----------------------------------------|--------------------------------------|
| [`@lucasvbr/pastel-tokens`](packages/tokens) | Colors, corners, spacing and type, as CSS variables |

## Principles

- **One filled button per screen**, for the main action. The others are outlined or plain text.
- **Names describe a role**, never a color: `accent`, not `blue`.
- **Corners follow size**: pill for buttons and badges, `field` for inputs, `card` for containers.
- **Every text color passes WCAG AA**, in both themes. The tests check it.

## Development

Requires Node 24.

```bash
npm install
npm run build
npm test
```

Then open `demo/index.html` in a browser.
