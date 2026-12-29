# @lucasvbr/pastel-svelte

The components of Pastel https://github.com/LucasVbr/pastel, for Svelte 5.

## Install

    npm install @lucasvbr/pastel-svelte

The components draw with the Pastel tokens and styles, which the package does not load for you: import them once in your app's CSS, before any component. That way the order of your `@layer`s is yours, and the styles load only once.

```css
@import '@lucasvbr/pastel-tokens';
@import '@lucasvbr/pastel-css';
```

With Tailwind 4, use the layer order from the [css package](https://github.com/LucasVbr/pastel/tree/main/packages/css#with-tailwind-4).

## Components

Button: `variant` is `default`, `primary` or `outline`, `size` is `sm`, `md`
(default) or `lg`. With `href` it renders a link; a disabled link loses its
`href`. Otherwise it is a `<button type="button">`, so pass `type="submit"` in
a form.

```svelte
<script>
  import {Button} from '@lucasvbr/pastel-svelte';
</script>

<Button variant="primary" onclick={save}>Save</Button>
<Button href="/docs">Docs</Button>
<Button type="submit" size="sm">Send</Button>
```

With `icon`, the button shows only its content, an SVG icon, in a circle at
the control height. It needs an `aria-label`: TypeScript asks for it.

```svelte
<Button icon aria-label="Close" onclick={close}><CloseIcon /></Button>
```

Field: a label and its input, linked by an id generated for you (or pass `id`).
`size` matches the button's, so a field and a button of the same size line up.
Other attributes go to the input.

```svelte
<Field label="Project title" bind:value={title} required />
```

`hint` shows help under the input; `error` replaces it, turns the border red
and marks the input `aria-invalid`. Both are linked to the input, so screen
readers read them. Pastel shows the error you pass: checking the value is up to
your app. `Field` renders a `<div class="pastel-field">` around the label, the
input and the message.

```svelte
<Field label="Email" type="email" bind:value={email} hint="Never shared." error={emailError} />
```

`Textarea` works like `Field`, for several lines:

```svelte
<Textarea label="Message" bind:value={message} rows={5} />
```

`Select` is a native `<select>` with a Pastel arrow: put the `<option>`
elements inside, and bind the chosen value. It takes `hint`, `error` and `size`
like `Field`:

```svelte
<Select label="Fruit" bind:value={fruit}>
  <option value="apple">Apple</option>
  <option value="pear">Pear</option>
</Select>
```

`Checkbox`: a box and its text. Bind `checked`, and `indeterminate` for a box
that is neither checked nor unchecked (a "select all" over a partial list). It
takes `hint` and `error`, for a box that must be checked:

```svelte
<Checkbox label="I accept the terms" bind:checked={accepted} error={termsError} />
```

`RadioGroup` and `Radio`: the group is a `<fieldset>` named by its `legend`; it
binds the chosen value and shares a `name` with its radios (generated when you
leave it out). `disabled` on the group disables every radio. It takes `hint`
and `error`:

```svelte
<RadioGroup legend="Delivery" bind:value={delivery}>
  <Radio value="home" label="At home" />
  <Radio value="shop" label="In a shop" />
</RadioGroup>
```

`Switch`: an on/off setting that applies at once, such as dark mode. It is a
checkbox with `role="switch"`; bind `checked`. It takes `hint` and `error`:

```svelte
<Switch label="Dark mode" bind:checked={dark} />
```

`Alert`: a message in a `tone` (`info`, `success`, `warning` or `danger`) with
an optional `title` and `icon` snippet. `live` gives it a live role; only a
`danger` is reliably announced that way, so prefer a toast for the others.
`dismissible` adds a close button (`dismissLabel`); closing sets the bindable
`open` to `false` and calls `ondismiss`:

```svelte
<Alert tone="danger" title="Payment declined" dismissible bind:open>Your card has expired.</Alert>
```

`Spinner`: a status named "Loading" (`label`), in `size` `sm`, `md` or `lg`.
An empty `label` makes it decorative, for a button that already says it:

```svelte
<Button disabled><Spinner size="sm" label="" /> Saving…</Button>
```

`Progress`: a `label`, a `value` out of `max` (100 by default) and a `hint`.
Leave `value` out while you cannot say how far along it is:

```svelte
<Progress label="Upload" value={sent} max={files.length} />
```

Toasts: put `<Toaster />` once in your layout, then call `toast()` anywhere. A
toast lasts 5 seconds (`duration`), a `danger` stays until closed, and the
countdown stops while the pointer or focus is on them. `toast()` does nothing
during server rendering:

```ts
import {dismissToast, toast} from '@lucasvbr/pastel-svelte';

toast.success('Invitation sent.');
const id = toast.danger('Your card has expired.', {title: 'Payment declined'});
dismissToast(id);
```

`Dialog`: a modal window with a `title`, its content and an `actions`
snippet. Bind `open`; Escape, the × (`closeLabel`) and a `<form
method="dialog">` close it and call `onclose`. A click behind closes it only
with `dismissible`:

```svelte
<Dialog title="Delete the project?" bind:open>
  <p>This cannot be undone.</p>
  {#snippet actions()}<Button onclick={() => (open = false)}>Cancel</Button>{/snippet}
</Dialog>
```

`Menu`: a button (`label`, or `icon` with a `trigger` snippet) that opens a
list of `MenuItem` (`onclick`, `tone="danger"`, `disabled`) and
`MenuSeparator`. The arrows, Home, End and Escape work, and it stays inside
the window:

```svelte
<Menu label="Actions">
  <MenuItem onclick={rename}>Rename</MenuItem>
  <MenuSeparator />
  <MenuItem tone="danger" onclick={remove}>Delete</MenuItem>
</Menu>
```

`Link`: a text link (`href`, `muted`). `external` opens it in a new tab with
an arrow and a hint for screen readers (`externalLabel`).

`Separator`: an `<hr>`, or `orientation="vertical"`, or a `label` such as "or"
between two lines.

`Tabs`: `Tabs` holds the chosen tab (`bind:value`), `TabList` names the row,
and each `Tab` goes with the `TabPanel` of the same `value`. The arrow keys,
Home and End move between tabs:

```svelte
<Tabs bind:value>
  <TabList label="Settings">
    <Tab value="profile">Profile</Tab>
    <Tab value="security">Security</Tab>
  </TabList>
  <TabPanel value="profile">…</TabPanel>
  <TabPanel value="security">…</TabPanel>
</Tabs>
```

`Breadcrumb`: `items` from the top page down, `{label, href}`; the last one
is the current page.

`Pagination`: `page`, `count` and `href={(page) => `?page=${page}`}` build
links to the pages, seven items at most; `previousLabel` and `nextLabel`
translate the ends.

`List` and `ListItem`: rows with a `title`, a `description`, and `start` and
`end` snippets for an avatar, a badge or a button. With `href` the whole row
is a link; then put no button or link in `end`.

`Table`: a `caption` names it, `compact` tightens it; write the `thead` and
`tbody` inside. A wide table scrolls sideways in its own region.

`Tooltip`: a short `text` shown on hover and focus, hidden on Escape. Spread
what its `children` snippet gets on one focusable element; it describes the
element, which keeps its own name:

```svelte
<Tooltip text="Copy the link">
  {#snippet children(target)}
    <Button icon aria-label="Copy" {...target}><CopyIcon /></Button>
  {/snippet}
</Tooltip>
```

Badge (`tone`: `success`, `warning`, `danger` or `info`) and Card:

```svelte
<Badge tone="success">Published</Badge>
<Card>Pastel</Card>
```

`Avatar`: a picture in a circle. Without `src`, or when the picture fails to
load, it shows `initials`, named by `alt` for assistive tech; an empty `alt`
makes it decorative. `size` matches the button's, so an avatar and a button of
the same size line up. For any other size, set `--pastel-avatar-size` on the
avatar itself.

```svelte
<Avatar src="/me.png" alt="Lucas" initials="LV" />
<Avatar alt="Lucas" initials="LV" size="lg" />
<Avatar alt="Lucas" initials="LV" style="--pastel-avatar-size: 8rem" />
```

Every component takes a `class`, added to its Pastel classes, and forwards the
other attributes to its element.

## Your own styles and Tailwind

The styles come from [`@lucasvbr/pastel-css`](https://github.com/LucasVbr/pastel/tree/main/packages/css): see its README for
overriding them and for the layer order to declare with Tailwind 4.
