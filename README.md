# Pastel

A quiet, rounded design system. Its blue comes from woad (*pastel* in French), the plant that made Toulouse rich.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
  <img src="docs/preview-light.png" alt="Pastel colors, buttons, input, badges and card" width="760">
</picture>

## Packages

| Package                                      | Content                                             | Status  |
|----------------------------------------------|-----------------------------------------------------|---------|
| [`@lucasvbr/pastel-tokens`](packages/tokens) | Colors, corners, spacing and type, as CSS variables | Ready   |
| [`@lucasvbr/pastel-css`](packages/css)       | Look of the components, as plain CSS classes        | Ready   |
| `@lucasvbr/pastel-svelte`                    | Svelte components                                   | Planned |

Each layer builds on the one before: a color is defined once, a button is drawn once, and a framework package only adds behavior.

## Usage

```css
@import '@lucasvbr/pastel-tokens';

.card {
  background: var(--pastel-surface);
  color: var(--pastel-ink);
  border: 1px solid var(--pastel-border);
  border-radius: var(--pastel-radius-card);
}
```

Then add the components, and use their classes:

```css
@import '@lucasvbr/pastel-tokens';
@import '@lucasvbr/pastel-css';
```

```html
<button class="pastel-button pastel-button--primary">Save</button>
<span class="pastel-badge pastel-badge--success">Published</span>
```

To use the components with Tailwind 4, see the [css package](packages/css/README.md#with-tailwind-4) for the layer order.

The light and dark themes follow the system. See the [tokens package](packages/tokens) to force a theme or to use Tailwind.

## Principles

- **One filled button per screen**, for the main action. The others are outlined or plain text.
- **Names describe a role**, never a color: `accent`, not `blue`.
- **Corners follow size**: `pill` for buttons and badges, `field` for inputs, `card` for containers.
- **Every text color passes WCAG AA**, in both themes. The tests check it.

## Development

Requires Node 24.

```bash
npm install
npm run build
npm test
```

After the build, open `demo/index.html` in a browser to see the result.

To change a value, edit [`packages/tokens/src/tokens.ts`](packages/tokens/src/tokens.ts): the CSS files are generated from it.

## Releasing

Versions and publishing are handled by [Changesets](https://github.com/changesets/changesets).

1. In your PR, run `npm run changeset` to describe the change and pick the version bump.
2. When the PR is merged to `main`, a bot opens a "Version packages" PR.
3. GitHub does not run CI on PRs opened by the bot: close and reopen that PR to trigger the `test` check.
4. Merging the "Version packages" PR publishes the changed packages to npm.

A brand-new package is published the first time by hand (`npm publish -w <name>`). Then add its Trusted Publisher on npmjs.com (repository `LucasVbr/pastel`, workflow `release.yml`) before merging anything that would publish it.

## License

[MIT](LICENSE)
