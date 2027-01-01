<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/icon-dark.svg">
  <img src="docs/icon-light.svg" alt="" width="72" height="72">
</picture>

# Pastel

[![pastel-tokens on npm](https://img.shields.io/npm/v/@lucasvbr/pastel-tokens?label=pastel-tokens)](https://www.npmjs.com/package/@lucasvbr/pastel-tokens)
[![pastel-css on npm](https://img.shields.io/npm/v/@lucasvbr/pastel-css?label=pastel-css)](https://www.npmjs.com/package/@lucasvbr/pastel-css)
[![pastel-svelte on npm](https://img.shields.io/npm/v/@lucasvbr/pastel-svelte?label=pastel-svelte)](https://www.npmjs.com/package/@lucasvbr/pastel-svelte)
[![pastel-starlight on npm](https://img.shields.io/npm/v/@lucasvbr/pastel-starlight?label=pastel-starlight)](https://www.npmjs.com/package/@lucasvbr/pastel-starlight)

A quiet, rounded design system. Its blue comes from woad (_pastel_ in French), the plant that made Toulouse rich.

**Documentation: https://projects.lucasvbr.dev/pastel/**: every token and component, live, in light and dark.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
  <img src="docs/preview-light.png" alt="Pastel colors, buttons, input, badges and card" width="760">
</picture>

## Packages

| Package                                            | Content                                             | Status |
| -------------------------------------------------- | --------------------------------------------------- | ------ |
| [`@lucasvbr/pastel-tokens`](packages/tokens)       | Colors, corners, spacing and type, as CSS variables | Ready  |
| [`@lucasvbr/pastel-css`](packages/css)             | Look of the components, as plain CSS classes        | Ready  |
| [`@lucasvbr/pastel-svelte`](packages/svelte)       | Svelte 5 components                                 | Ready  |
| [`@lucasvbr/pastel-starlight`](packages/starlight) | Theme for Starlight documentation sites             | Ready  |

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

To see everything, run `npm run docs`: it builds the packages and serves the docs site at http://localhost:4321/pastel/.

Before pushing, run `npm run format` and `npm run lint`: the CI fails if a file is not formatted with Prettier or if ESLint reports an error.

To change a value, edit [`packages/tokens/src/tokens.ts`](packages/tokens/src/tokens.ts): the CSS files are generated from it.

## Releasing

The repository follows git-flow:

- `develop` is the default branch. Work happens on `feature/<name>` branches cut from `develop`, merged back through a PR.
- `main` only receives releases. Merging into `main` is what publishes to npm.
- A release goes through a `release/<version>` branch cut from `develop`, merged into `main`, then back into `develop`.
- An urgent fix goes through a `hotfix/<name>` branch cut from `main`, merged into `main`, then into `develop`.
- GitHub deletes a PR's branch once it is merged. `main` and `develop` are never deleted: a ruleset protects them.

Versions and publishing are handled by [Changesets](https://github.com/changesets/changesets).

1. In your feature PR, run `npm run changeset` to describe the change and pick the version bump.
2. When a release is merged to `main`, a bot opens a "Version packages" PR against `main`.
3. GitHub does not run CI on PRs opened by the bot: close and reopen that PR to trigger the `test` check.
4. Merging the "Version packages" PR publishes the changed packages to npm. Then merge `main` back into `develop` so it gets the new versions and changelogs.

A brand-new package is published the first time by hand (`npm publish -w <name>`). Then add its Trusted Publisher on npmjs.com (repository `LucasVbr/pastel`, workflow `release.yml`) before merging anything that would publish it.

## License

[MIT](LICENSE)
