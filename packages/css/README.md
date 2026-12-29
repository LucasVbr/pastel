# @lucasvbr/pastel-css

The components of Pastel https://github.com/LucasVbr/pastel, as plain CSS classes.

## Install

    npm install @lucasvbr/pastel-css

The classes use the `--pastel-*` variables, so load the tokens first:

    @import '@lucasvbr/pastel-tokens';
    @import '@lucasvbr/pastel-css';

## Components

Button:

    <button class="pastel-button pastel-button--primary">Save</button>
    <button class="pastel-button pastel-button--outline">Cancel</button>
    <a class="pastel-button" href="/">Link</a>

Field: `pastel-field` stacks the label, the input and a hint or an error.
Link the message with `aria-describedby`; with an error, add
`aria-invalid="true"` to the input and use `pastel-error` instead of
`pastel-hint`:

    <div class="pastel-field">
      <label class="pastel-label" for="email">Email</label>
      <input class="pastel-input" id="email" aria-describedby="email-hint">
      <p class="pastel-hint" id="email-hint">Never shared.</p>
    </div>

    <div class="pastel-field">
      <label class="pastel-label" for="email">Email</label>
      <input class="pastel-input" id="email" aria-invalid="true" aria-describedby="email-error">
      <p class="pastel-error" id="email-error">Enter an email address.</p>
    </div>

Textarea: the same with `pastel-textarea`, which is at least two control
heights tall and grows vertically. It has its own `--sm` and `--lg`:

    <textarea class="pastel-textarea" id="message" rows="5"></textarea>

Select: a native `<select>` with `pastel-select`, which draws the arrow in the
text color. It has its own `--sm` and `--lg`:

    <select class="pastel-select" id="fruit">
      <option>Apple</option>
      <option>Pear</option>
    </select>

Checkbox: `pastel-checkbox` on the input, in a `pastel-check` label that lines
it up with its text. Put it in a `pastel-field` for a hint or an error. The
mixed state is the `indeterminate` property, set from JavaScript. These rules
are in `choice.css`, which needs `field.css` for the hint and the error:

    <div class="pastel-field">
      <label class="pastel-check">
        <input class="pastel-checkbox" type="checkbox" name="terms"> I accept the terms
      </label>
    </div>

Radio: `pastel-radio` works like the checkbox. Group the radios in a
`pastel-fieldset` with `role="radiogroup"`, named by a `pastel-label` legend;
with an error, put `aria-invalid="true"` and `aria-describedby` on the
fieldset (ARIA does not allow `aria-invalid` on a radio):

    <fieldset class="pastel-fieldset" role="radiogroup">
      <legend class="pastel-label">Delivery</legend>
      <label class="pastel-check"><input class="pastel-radio" type="radio" name="delivery" value="home"> At home</label>
      <label class="pastel-check"><input class="pastel-radio" type="radio" name="delivery" value="shop"> In a shop</label>
    </fieldset>

Switch: `pastel-switch` on a checkbox with `role="switch"`, which screen
readers announce as on or off. The knob does not slide when the system asks
for reduced motion:

    <label class="pastel-check">
      <input class="pastel-switch" type="checkbox" role="switch"> Dark mode
    </label>

Alert: `pastel-alert`, with `--success`, `--warning` or `--danger` (info is
the default). A thick bar and the title take the tone's color. Add
`role="status"` (or `role="alert"` for a danger) only when it appears after
something the person did:

    <div class="pastel-alert pastel-alert--danger">
      <div class="pastel-alert__content">
        <p class="pastel-alert__title">Payment declined</p>
        <div class="pastel-alert__body">Your card has expired.</div>
      </div>
    </div>

Spinner: `pastel-spinner`, a turning ring (it pulses instead when the system
asks for reduced motion), with `--sm` or `--lg`. Name it:

    <span class="pastel-spinner" role="status" aria-label="Loading"></span>

Progress: `pastel-progress` on a native `<progress>`, a thin track with its
value in the accent. Without `value`, a band slides along it (it pulses instead
when the system asks for reduced motion):

    <div class="pastel-field">
      <label class="pastel-label" for="upload">Upload</label>
      <progress class="pastel-progress" id="upload" max="100" value="40">40%</progress>
    </div>

Toast: `pastel-toaster` holds the toasts in the bottom corner, in two regions
there from the start (a `role="status"` one and a `role="alert"` one for
errors). A toast is an alert with `pastel-toast` (`toast.css` needs
`alert.css`); showing, timing and announcing them is up to your script, or use
the Svelte `Toaster`.

Dialog: `pastel-dialog` on a native `<dialog>`, opened with `showModal()`: a
title, a body that scrolls and a row of actions, over a dimmed page:

    <dialog class="pastel-dialog" aria-labelledby="delete-title">
      <div class="pastel-dialog__header">
        <h2 class="pastel-dialog__title" id="delete-title">Delete the project?</h2>
      </div>
      <div class="pastel-dialog__body"><p>This cannot be undone.</p></div>
      <div class="pastel-dialog__actions">…buttons…</div>
    </dialog>

Menu: `pastel-menu` on a popover of `pastel-menu__item` buttons (with
`--danger`) and `pastel-menu__separator`. Give the button `pastel-anchor`, the
menu `pastel-menu--anchored` and both the same `--pastel-anchor` to open it
under the button where the browser supports anchor positioning; the keyboard
is up to your script:

    <button class="pastel-button pastel-anchor" popovertarget="project-menu"
      aria-haspopup="menu" aria-expanded="false" style="--pastel-anchor: --project">Project</button>
    <div class="pastel-menu pastel-menu--anchored" id="project-menu" popover role="menu"
      style="--pastel-anchor: --project">
      <button class="pastel-menu__item" type="button" role="menuitem" tabindex="-1">Rename</button>
    </div>

Link: `pastel-link` on an `<a>`, underlined in the accent color;
`pastel-link--muted` in the text color. An external link adds
`<svg class="pastel-link__external" aria-hidden="true">` and
`<span class="pastel-link__hint">(opens in a new tab)</span>`.

Separator: `pastel-separator` on an `<hr>`; `pastel-separator--vertical` on
`<div role="separator" aria-orientation="vertical">`; `pastel-separator--label`
on `<div role="separator">` with a short word such as "or".

Tabs: `pastel-tabs` around a `pastel-tabs__list` (`role="tablist"`) of
`pastel-tabs__tab` buttons (`role="tab"`, `aria-selected`, `aria-controls`)
and their `pastel-tabs__panel` (`role="tabpanel"`, `hidden` when not chosen).
Choosing a tab, and the arrow keys, are up to your script.

Breadcrumb: `<nav class="pastel-breadcrumb" aria-label="Breadcrumb">` around
an `<ol class="pastel-breadcrumb__list">` of `pastel-breadcrumb__item`; the
links are `pastel-link pastel-link--muted` and the last item is
`<span aria-current="page">`.

Pagination: `<nav class="pastel-pagination" aria-label="Pagination">` around a
`<ul class="pastel-pagination__list">` of `pastel-pagination__link` links; the
current page has `aria-current="page"`, "…" is a `pastel-pagination__gap`
with `aria-hidden="true"`, and Previous or Next at an end has no `href` and
`aria-disabled="true"`.

List: `<ul class="pastel-list">` of `pastel-list__item`; each holds a
`pastel-list__row` (a `<div>`, or an `<a>` with `pastel-list__link` to make
the whole row a link) with an optional `pastel-list__start`, a
`pastel-list__content` (`pastel-list__title`, `pastel-list__description`) and
an optional `pastel-list__end`.

Table: `<div class="pastel-table-scroll" role="region" aria-labelledby
tabindex="0">` around a `<table class="pastel-table">` with a `<caption>`;
`pastel-table__num` puts numbers at the end of a column, and
`pastel-table--compact` leaves less room in the cells.

Tooltip: `pastel-tooltip` on a manual popover with `role="tooltip"`, tied to
its element by `aria-describedby`; showing it on hover and focus is up to your
script. `pastel-anchor`, `pastel-tooltip--anchored` and the same
`--pastel-anchor` place it above the element where the browser supports
anchor positioning. Never put in it something the person needs.

Sizes: button and input are medium by default and share the same height, so
they line up side by side. Add `--sm` or `--lg` for the other sizes:

    <input class="pastel-input pastel-input--sm" aria-label="Search">
    <button class="pastel-button pastel-button--primary pastel-button--sm">Search</button>

Icon button: add `--icon` for a circle with only an icon, as tall as a line of
text. Name it with `aria-label`:

    <button class="pastel-button pastel-button--icon" aria-label="Close"><svg aria-hidden="true">…</svg></button>

Badge (`--success`, `--warning`, `--danger`, `--info`):

    <span class="pastel-badge pastel-badge--success">Published</span>

Card:

    <div class="pastel-card">Pastel</div>

Avatar: a picture in a circle, or initials (one to three letters) when there is
no picture. Name the initials for assistive tech, or hide a decorative avatar:

    <span class="pastel-avatar"><img class="pastel-avatar__image" src="/me.png" alt="Lucas"></span>
    <span class="pastel-avatar" role="img" aria-label="Lucas">LV</span>
    <span class="pastel-avatar" aria-hidden="true">LV</span>

It is medium by default, with `--sm` and `--lg` at the heights of the buttons
and inputs. For any other size, set `--pastel-avatar-size` on the avatar itself
(not on a parent): the circle and the initials follow.

    <span class="pastel-avatar" style="--pastel-avatar-size: 8rem" role="img" aria-label="Lucas">LV</span>

With Tailwind, `class="[--pastel-avatar-size:8rem]"` does the same.

## One component only

    @import '@lucasvbr/pastel-tokens';
    @import '@lucasvbr/pastel-css/badge.css';

## Your own styles

Every rule lives in `@layer pastel`. Styles written outside a layer always win,
whatever their specificity, so `.pastel-button { color: red }` just works. Unlayered resets and base
styles (for example `button { all: unset }`) also beat Pastel, so put your own
resets in a layer declared before `pastel` (for example `@layer reset, pastel;`).

## With Tailwind 4

Declare the layer order before importing Tailwind:

```css
@layer theme, base, pastel, components, utilities;
@import 'tailwindcss';
@import '@lucasvbr/pastel-tokens/tailwind.css';
@import '@lucasvbr/pastel-css';
```

Utilities must beat Pastel (`px-8` on a `.pastel-button`), and Pastel must beat
Tailwind's preflight, which lives in `base`.

## One primary per screen

Use a single `pastel-button--primary` on a screen. Everything else is the
default or `--outline` button.
