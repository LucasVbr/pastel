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

Field:

    <label class="pastel-label" for="name">Project title</label>
    <input class="pastel-input" id="name" value="Pastel">

Badge (`--success`, `--warning`, `--danger`, `--info`):

    <span class="pastel-badge pastel-badge--success">Published</span>

Card:

    <div class="pastel-card">Pastel</div>

## One component only

    @import '@lucasvbr/pastel-tokens';
    @import '@lucasvbr/pastel-css/badge.css';

## Your own styles

Every rule lives in `@layer pastel`. Styles written outside a layer always win,
whatever their specificity, so `.pastel-button { color: red }` just works.

## One primary per screen

Use a single `pastel-button--primary` on a screen. Everything else is the
default or `--outline` button.
