import assert from 'node:assert/strict';
import {before, describe, test} from 'node:test';
import {components} from './helpers.ts';

async function read(file: string): Promise<string> {
  return (await components()).find(({name}) => name === file)?.css ?? '';
}

/** Body of every rule whose selector list contains `selector`, joined. */
function rules(css: string, selector: string): string {
  const bodies: string[] = [];
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selectors, body] of bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (selectors.split(',').some((s) => s.trim() === selector)) bodies.push(body);
  }
  return bodies.join('\n');
}

/** Shared by button and field: three sizes and a focus ring built from tokens. */
function sizedControl(name: string, getCss: () => string): void {
  test('is medium by default, with small and large sizes', () => {
    const css = getCss();
    assert.match(css, /min-height: var\(--pastel-control-md\)/);
    for (const size of ['sm', 'lg']) {
      assert.match(css, new RegExp(`\\.${name}--${size} \\{[^}]*--pastel-control-${size}`), size);
    }
  });

  test('focus ring uses the tokens', () => {
    const css = getCss();
    assert.match(css, /outline: var\(--pastel-border-width-focus\) solid/);
    assert.match(css, /outline-offset: var\(--pastel-focus-offset\)/);
  });

  test('height does not depend on the page line-height', () => {
    assert.match(getCss(), /line-height: 1\.2/);
  });

  test('large size uses the base text size', () => {
    assert.match(getCss(), new RegExp(`\\.${name}--lg \\{[^}]*--pastel-text-base`));
  });

  test('height includes the border', () => {
    assert.match(getCss(), /box-sizing: border-box/);
  });
}

describe('button', () => {
  let css = '';
  before(async () => {
    css = await read('button.css');
  });

  test('works on links', () => {
    assert.match(css, /text-decoration: none/);
    assert.match(css, /display: inline-flex/);
  });

  test('disabled looks the same both ways', () => {
    assert.match(css, /:disabled/);
    assert.match(css, /\[aria-disabled='true'\]/);
  });

  test('hover is guarded when disabled', () => {
    const guarded = css.match(/:not\(:disabled, \[aria-disabled='true'\]\):hover/g);
    assert.equal(guarded?.length, 2);
  });

  test('inherits the font', () => {
    assert.match(css, /font: inherit/);
  });

  test('has the three variants', () => {
    assert.match(css, /\.pastel-button--primary/);
    assert.match(css, /\.pastel-button--outline/);
  });

  sizedControl('pastel-button', () => css);

  test('icon button is a circle as wide as it is tall', () => {
    assert.match(css, /\.pastel-button--icon \{[^}]*padding: 0/);
    assert.match(css, /\.pastel-button--icon \{[^}]*width: var\(--pastel-control-md\)/);
    // A stretching flex or grid parent must not turn the circle into a pill.
    assert.match(css, /\.pastel-button--icon \{[^}]*height: var\(--pastel-control-md\)/);
    assert.match(css, /\.pastel-button--icon \{[^}]*overflow: hidden/);
    for (const size of ['sm', 'lg']) {
      assert.match(
        css,
        new RegExp(
          `\\.pastel-button--icon\\.pastel-button--${size} \\{[^}]*width: var\\(--pastel-control-${size}\\)`,
        ),
        size,
      );
      assert.match(
        css,
        new RegExp(
          `\\.pastel-button--icon\\.pastel-button--${size} \\{[^}]*height: var\\(--pastel-control-${size}\\)`,
        ),
        `${size} height`,
      );
    }
  });

  test('the icon follows the text size', () => {
    assert.match(css, /\.pastel-button--icon svg \{[^}]*width: 1lh/);
    assert.match(css, /\.pastel-button--icon svg \{[^}]*height: 1lh/);
  });
});

describe('field', () => {
  let css = '';
  before(async () => {
    css = await read('field.css');
  });

  test('input inherits the font', () => {
    assert.match(css, /font: inherit/);
  });

  test('input fits its container', () => {
    assert.match(css, /box-sizing: border-box/);
  });

  test('has label and input', () => {
    assert.match(css, /\.pastel-label/);
    assert.match(css, /\.pastel-input/);
    assert.match(css, /:focus-visible/);
  });

  sizedControl('pastel-input', () => css);

  test('a field stacks label, control and message', () => {
    const field = rules(css, '.pastel-field');
    assert.match(field, /display: flex/);
    assert.match(field, /flex-direction: column/);
    assert.match(field, /gap: var\(--pastel-space-1\)/);
    assert.match(rules(css, '.pastel-field > .pastel-label'), /margin-bottom: 0/);
  });

  test('hint is muted and error is danger, both small', () => {
    for (const [name, color] of [
      ['.pastel-hint', 'ink-muted'],
      ['.pastel-error', 'danger'],
    ]) {
      const body = rules(css, name);
      assert.match(body, new RegExp(`color: var\\(--pastel-${color}\\)`), name);
      assert.match(body, /font-size: var\(--pastel-text-sm\)/, name);
      assert.match(body, /margin: 0/, name);
    }
  });

  test('an invalid input or textarea has a danger border', () => {
    for (const control of ['.pastel-input', '.pastel-textarea']) {
      assert.match(
        rules(css, `${control}[aria-invalid='true']`),
        /border-color: var\(--pastel-danger\)/,
        control,
      );
    }
  });

  test('a disabled input or textarea is dimmed', () => {
    for (const control of ['.pastel-input', '.pastel-textarea']) {
      const body = rules(css, `${control}:disabled`);
      assert.match(body, /opacity: 0\.5/, control);
      assert.match(body, /cursor: not-allowed/, control);
    }
  });

  test('select looks like an input, with room for its arrow', () => {
    const select = rules(css, '.pastel-select');
    assert.match(select, /border-radius: var\(--pastel-radius-field\)/);
    assert.match(select, /appearance: none/);
    assert.match(select, /padding-inline-end: calc\(/);
    assert.match(select, /min-height: var\(--pastel-control-md\)/);
    for (const size of ['sm', 'lg']) {
      assert.match(
        rules(css, `.pastel-select--${size}`),
        new RegExp(`min-height: var\\(--pastel-control-${size}\\)`),
        size,
      );
    }
    assert.match(
      rules(css, ".pastel-select[aria-invalid='true']"),
      /border-color: var\(--pastel-danger\)/,
    );
    assert.match(rules(css, '.pastel-select:disabled'), /opacity: 0\.5/);
    assert.match(
      rules(css, '.pastel-select:focus-visible'),
      /outline: var\(--pastel-border-width-focus\)/,
    );
  });

  test('the select arrow follows the text color', () => {
    assert.match(rules(css, '.pastel-select'), /currentColor/);
  });

  test('no hard-coded color', () => {
    assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i);
  });

  test('in forced colors, the select gets its native arrow back', () => {
    const forced = css.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n {2}\}/)?.[1] ?? '';
    assert.match(forced, /\.pastel-select \{[^}]*appearance: auto/);
    assert.match(forced, /\.pastel-select \{[^}]*background-image: none/);
  });

  test('textarea looks like an input and grows vertically', () => {
    assert.match(rules(css, '.pastel-textarea'), /border-radius: var\(--pastel-radius-field\)/);
    assert.match(rules(css, '.pastel-textarea'), /resize: vertical/);
    assert.match(
      rules(css, '.pastel-textarea'),
      /min-height: calc\(var\(--pastel-control-md\) \* 2\)/,
    );
    for (const size of ['sm', 'lg']) {
      assert.match(
        rules(css, `.pastel-textarea--${size}`),
        new RegExp(`min-height: calc\\(var\\(--pastel-control-${size}\\) \\* 2\\)`),
        size,
      );
    }
    assert.match(
      rules(css, '.pastel-textarea:focus-visible'),
      /outline: var\(--pastel-border-width-focus\)/,
    );
  });
});

describe('choice', () => {
  let css = '';
  before(async () => {
    css = await read('choice.css');
  });

  test('a check label lines up its control and text', () => {
    const check = rules(css, '.pastel-check');
    assert.match(check, /display: inline-flex/);
    assert.match(check, /align-items: center/);
    assert.match(check, /gap: var\(--pastel-space-2\)/);
    assert.match(check, /cursor: pointer/);
  });

  test('checkbox is drawn from the tokens', () => {
    const box = rules(css, '.pastel-checkbox');
    assert.match(box, /appearance: none/);
    assert.match(box, /width: calc\(var\(--pastel-text-base\) \* 1\.25\)/);
    assert.match(box, /height: calc\(var\(--pastel-text-base\) \* 1\.25\)/);
    assert.match(box, /border-radius: calc\(var\(--pastel-radius-field\) \/ 2\)/);
    assert.match(
      box,
      /border: var\(--pastel-border-width-default\) solid var\(--pastel-border-strong\)/,
    );
    assert.match(box, /flex-shrink: 0/);
  });

  test('a checked or indeterminate box is filled with the accent', () => {
    for (const state of [':checked', ':indeterminate']) {
      assert.match(
        rules(css, `.pastel-checkbox${state}`),
        /background-color: var\(--pastel-accent\)/,
        state,
      );
    }
  });

  test('checkbox focus ring uses the tokens', () => {
    const focus = rules(css, '.pastel-checkbox:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
    assert.match(focus, /outline-offset: var\(--pastel-focus-offset\)/);
  });

  test('a disabled checkbox is dimmed and its label muted', () => {
    const box = rules(css, '.pastel-checkbox:disabled');
    assert.match(box, /opacity: 0\.5/);
    assert.match(box, /cursor: not-allowed/);
    const label = rules(css, '.pastel-check:has(:disabled)');
    assert.match(label, /color: var\(--pastel-ink-muted\)/);
    assert.match(label, /cursor: not-allowed/);
  });

  test('an invalid checkbox has a danger border', () => {
    assert.match(
      rules(css, ".pastel-checkbox[aria-invalid='true']"),
      /border-color: var\(--pastel-danger\)/,
    );
  });

  test('radio is a round box filled with the accent when chosen', () => {
    const radio = rules(css, '.pastel-radio');
    assert.match(radio, /appearance: none/);
    assert.match(radio, /border-radius: var\(--pastel-radius-pill\)/);
    assert.match(radio, /width: calc\(var\(--pastel-text-base\) \* 1\.25\)/);
    assert.match(rules(css, '.pastel-radio:checked'), /background-color: var\(--pastel-accent\)/);
    // The group carries aria-invalid (ARIA does not allow it on a radio).
    assert.match(
      rules(css, ".pastel-fieldset[aria-invalid='true'] .pastel-radio"),
      /border-color: var\(--pastel-danger\)/,
    );
    assert.match(
      rules(css, '.pastel-radio:focus-visible'),
      /outline-offset: var\(--pastel-focus-offset\)/,
    );
    assert.match(rules(css, '.pastel-radio:disabled'), /opacity: 0\.5/);
  });

  test('a fieldset groups its options without a frame', () => {
    const fieldset = rules(css, '.pastel-fieldset');
    assert.match(fieldset, /border: 0/);
    assert.match(fieldset, /margin: 0/);
    assert.match(fieldset, /padding: 0/);
    assert.match(fieldset, /min-width: 0/);
    assert.match(fieldset, /flex-direction: column/);
    assert.match(fieldset, /gap: var\(--pastel-space-2\)/);
  });

  test('switch is a pill twice as wide as tall', () => {
    const track = rules(css, '.pastel-switch');
    assert.match(track, /--pastel-switch-size: calc\(var\(--pastel-text-base\) \* 1\.25\)/);
    assert.match(track, /appearance: none/);
    assert.match(track, /width: calc\(var\(--pastel-switch-size\) \* 2\)/);
    assert.match(track, /height: var\(--pastel-switch-size\)/);
    assert.match(track, /border-radius: var\(--pastel-radius-pill\)/);
    assert.match(track, /background-color: var\(--pastel-border-strong\)/);
    assert.match(rules(css, '.pastel-switch:checked'), /background-color: var\(--pastel-accent\)/);
    assert.match(
      rules(css, '.pastel-switch:focus-visible'),
      /outline-offset: var\(--pastel-focus-offset\)/,
    );
    assert.match(rules(css, '.pastel-switch:disabled'), /opacity: 0\.5/);
    assert.match(
      rules(css, ".pastel-switch[aria-invalid='true']"),
      /outline: var\(--pastel-border-width-default\) solid var\(--pastel-danger\)/,
    );
  });

  test('the switch knob slides, unless motion is reduced', () => {
    assert.match(rules(css, '.pastel-switch::before'), /transition: /);
    assert.match(
      css,
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.pastel-switch::before \{\s*transition: none/,
    );
  });

  test('a check label is only as wide as its content, even in a field', () => {
    assert.match(rules(css, '.pastel-field > .pastel-check'), /align-self: flex-start/);
  });

  test('in forced colors, a checked control stays visible', () => {
    const forced = css.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n {2}\}/)?.[1] ?? '';
    assert.match(forced, /forced-color-adjust: none/);
    assert.match(forced, /background-color: CanvasText/);
    assert.match(forced, /border-color: Highlight/);
    assert.match(
      forced,
      /\.pastel-switch \{[^}]*border: var\(--pastel-border-width-default\) solid CanvasText/,
    );
  });

  test('the legend lines up with the options', () => {
    assert.match(rules(css, '.pastel-fieldset > .pastel-label'), /padding: 0/);
  });

  test('no hard-coded color', () => {
    assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i);
  });
});

describe('alert', () => {
  let css = '';
  before(async () => {
    css = await read('alert.css');
  });

  test('an alert is a row with a thick bar in its tone', () => {
    const alert = rules(css, '.pastel-alert');
    assert.match(alert, /display: flex/);
    assert.match(alert, /--pastel-alert-tone: var\(--pastel-accent\)/);
    assert.match(
      alert,
      /border-inline-start: calc\(var\(--pastel-border-width-focus\) \* 2\) solid var\(--pastel-alert-tone\)/,
    );
    assert.match(alert, /background: var\(--pastel-surface\)/);
    assert.match(alert, /border-radius: var\(--pastel-radius-field\)/);
  });

  test('each tone sets the tone color', () => {
    for (const tone of ['success', 'warning', 'danger']) {
      assert.match(
        rules(css, `.pastel-alert--${tone}`),
        new RegExp(`--pastel-alert-tone: var\\(--pastel-${tone}\\)`),
        tone,
      );
    }
  });

  test('the title takes the tone color and the content can shrink', () => {
    const title = rules(css, '.pastel-alert__title');
    assert.match(title, /color: var\(--pastel-alert-tone\)/);
    assert.match(title, /font-weight: 600/);
    assert.match(rules(css, '.pastel-alert__content'), /min-width: 0/);
    assert.match(rules(css, '.pastel-alert__icon'), /color: var\(--pastel-alert-tone\)/);
  });

  test('in forced colors, the bar stays visible', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*border-inline-start-color: CanvasText/,
    );
  });

  test('no hard-coded color', () => {
    assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i);
  });
});

test('a button spaces out an icon or a spinner from its text', async () => {
  assert.match(rules(await read('button.css'), '.pastel-button'), /gap: var\(--pastel-space-2\)/);
});

describe('spinner', () => {
  let css = '';
  before(async () => {
    css = await read('spinner.css');
  });

  test('a spinner is a ring as big as half a control', () => {
    const spinner = rules(css, '.pastel-spinner');
    assert.match(spinner, /--pastel-spinner-size: calc\(var\(--pastel-control-md\) \* 0\.5\)/);
    assert.match(spinner, /width: var\(--pastel-spinner-size\)/);
    assert.match(spinner, /height: var\(--pastel-spinner-size\)/);
    assert.match(spinner, /border-radius: var\(--pastel-radius-pill\)/);
    assert.match(spinner, /border-top-color: var\(--pastel-accent\)/);
    assert.match(
      spinner,
      /border: var\(--pastel-border-width-focus\) solid var\(--pastel-accent-soft\)/,
    );
    assert.match(spinner, /animation: pastel-spin /);
  });

  test('sizes follow the control heights', () => {
    for (const size of ['sm', 'lg']) {
      assert.match(
        rules(css, `.pastel-spinner--${size}`),
        new RegExp(`--pastel-spinner-size: calc\\(var\\(--pastel-control-${size}\\) \\* 0\\.5\\)`),
      );
    }
  });

  test('it turns, or pulses when the system asks for reduced motion', () => {
    assert.match(css, /@keyframes pastel-spin \{[\s\S]*?rotate\(1turn\)/);
    assert.match(
      css,
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.pastel-spinner \{\s*animation: pastel-pulse /,
    );
    assert.match(css, /@keyframes pastel-pulse \{[\s\S]*?opacity/);
  });

  test('in forced colors, the ring and its turning part stay visible', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*border-color: CanvasText;[\s\S]*border-top-color: Highlight/,
    );
  });
});

describe('progress', () => {
  let css = '';
  before(async () => {
    css = await read('progress.css');
  });

  test('a progress bar is a thin pill track', () => {
    const bar = rules(css, '.pastel-progress');
    assert.match(bar, /appearance: none/);
    assert.match(bar, /width: 100%/);
    assert.match(bar, /height: var\(--pastel-space-2\)/);
    assert.match(bar, /border-radius: var\(--pastel-radius-pill\)/);
    assert.match(bar, /background: var\(--pastel-accent-soft\)/);
  });

  test('the value is drawn in the accent, one rule per engine', () => {
    // An unknown pseudo-element would drop the whole selector list: keep them apart.
    for (const pseudo of ['::-webkit-progress-value', '::-moz-progress-bar']) {
      const rule = rules(css, `.pastel-progress${pseudo}`);
      assert.match(rule, /background: var\(--pastel-accent\)/, pseudo);
      assert.doesNotMatch(css, new RegExp(`,\\s*\\.pastel-progress${pseudo}`), pseudo);
    }
    assert.match(rules(css, '.pastel-progress::-webkit-progress-bar'), /background: transparent/);
  });

  test('an indeterminate bar slides, or pulses when the system asks for reduced motion', () => {
    assert.match(rules(css, '.pastel-progress:indeterminate'), /animation: pastel-progress-slide /);
    assert.match(css, /@keyframes pastel-progress-slide/);
    assert.match(
      css,
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.pastel-progress:indeterminate \{\s*animation: pastel-pulse /,
    );
    assert.match(css, /@keyframes pastel-pulse/);
  });

  test('in forced colors, the track is outlined and the value highlighted', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*border: var\(--pastel-border-width-default\) solid CanvasText[\s\S]*Highlight/,
    );
  });
});

describe('toast', () => {
  let css = '';
  before(async () => {
    css = await read('toast.css');
  });

  test('the toaster is fixed in the bottom corner, toasts stacked', () => {
    const toaster = rules(css, '.pastel-toaster');
    assert.match(toaster, /position: fixed/);
    assert.match(toaster, /inset-block-end: var\(--pastel-space-4\)/);
    assert.match(toaster, /inset-inline-end: var\(--pastel-space-4\)/);
    assert.match(toaster, /flex-direction: column/);
    assert.match(
      toaster,
      /width: min\(calc\(100% - var\(--pastel-space-4\) \* 2\), calc\(var\(--pastel-space-12\) \* 8\)\)/,
    );
    const list = rules(css, '.pastel-toaster__list');
    assert.match(list, /flex-direction: column/);
  });

  test('the live regions are never hidden, so they are watched before a toast comes', () => {
    assert.doesNotMatch(css, /display: none/);
  });

  test('a toast floats above the page and slides in', () => {
    const toast = rules(css, '.pastel-toast');
    assert.match(toast, /box-shadow: /);
    // The ink is light in the dark theme: a shadow in it would glow.
    assert.match(toast, /box-shadow: [^;]*color-mix\(in srgb, black /);
    assert.match(toast, /animation: pastel-toast-in /);
    assert.match(css, /@keyframes pastel-toast-in/);
  });

  test('no motion when the system asks for less', () => {
    assert.match(
      css,
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.pastel-toast \{\s*animation: none/,
    );
  });

  test('a toast is an alert: it does not restyle the tones', () => {
    assert.doesNotMatch(css, /--pastel-alert-tone/);
    assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i);
  });
});

describe('dialog', () => {
  let css = '';
  before(async () => {
    css = await read('dialog.css');
  });

  test('a dialog is a card that fits the screen', () => {
    const dialog = rules(css, '.pastel-dialog');
    assert.match(dialog, /background: var\(--pastel-surface\)/);
    assert.match(dialog, /color: var\(--pastel-ink\)/);
    assert.match(
      dialog,
      /border: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    assert.match(dialog, /border-radius: var\(--pastel-radius-card\)/);
    assert.match(dialog, /padding: 0/);
    assert.match(
      dialog,
      /width: min\(calc\(100% - var\(--pastel-space-4\) \* 2\), calc\(var\(--pastel-space-12\) \* 11\)\)/,
    );
    assert.match(dialog, /max-height: calc\(100% - var\(--pastel-space-4\) \* 2\)/);
    assert.match(dialog, /box-shadow: [^;]*color-mix\(in srgb, black /);
  });

  test('the body scrolls, the actions line up at the end', () => {
    assert.match(rules(css, '.pastel-dialog__body'), /overflow: auto/);
    const actions = rules(css, '.pastel-dialog__actions');
    assert.match(actions, /justify-content: flex-end/);
    assert.match(actions, /flex-wrap: wrap/);
    assert.match(actions, /gap: var\(--pastel-space-2\)/);
    assert.match(rules(css, '.pastel-dialog__title'), /font-size: var\(--pastel-text-lg\)/);
  });

  test('the page behind is dimmed', () => {
    assert.match(
      rules(css, '.pastel-dialog::backdrop'),
      /background: color-mix\(in srgb, black 40%, transparent\)/,
    );
  });

  test('it fades in, except when the system asks for less motion', () => {
    assert.match(rules(css, '.pastel-dialog[open]'), /animation: pastel-dialog-in /);
    assert.match(css, /@keyframes pastel-dialog-in/);
    assert.match(
      css,
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.pastel-dialog\[open\] \{\s*animation: none/,
    );
  });

  test('in forced colors, the box keeps an outline', () => {
    assert.match(css, /@media \(forced-colors: active\)[\s\S]*border-color: CanvasText/);
  });
});

describe('menu', () => {
  let css = '';
  before(async () => {
    css = await read('menu.css');
  });

  test('a menu is a small floating card, free of the popover defaults', () => {
    const menu = rules(css, '.pastel-menu');
    assert.match(menu, /margin: 0/);
    assert.match(menu, /inset: auto/);
    assert.match(menu, /background: var\(--pastel-surface\)/);
    assert.match(menu, /border: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/);
    assert.match(menu, /border-radius: var\(--pastel-radius-field\)/);
    assert.match(menu, /padding: var\(--pastel-space-1\)/);
    assert.match(menu, /min-width: calc\(var\(--pastel-space-12\) \* 3\.5\)/);
    assert.match(menu, /box-shadow: [^;]*color-mix\(in srgb, black /);
  });

  test('items fill the width, are as tall as a small control and light up on focus', () => {
    const item = rules(css, '.pastel-menu__item');
    assert.match(item, /width: 100%/);
    assert.match(item, /min-height: var\(--pastel-control-sm\)/);
    assert.match(item, /text-align: start/);
    assert.match(
      rules(css, '.pastel-menu__item:focus-visible'),
      /background: var\(--pastel-accent-soft\)/,
    );
    assert.match(rules(css, '.pastel-menu__item:hover'), /background: var\(--pastel-accent-soft\)/);
    assert.match(rules(css, '.pastel-menu__item--danger'), /color: var\(--pastel-danger\)/);
    assert.match(rules(css, '.pastel-menu__item:disabled'), /opacity: 0\.5/);
    assert.match(
      rules(css, '.pastel-menu__separator'),
      /border-top: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    // It also has pastel-separator: inside a menu, its own margin wins.
    assert.match(
      rules(css, '.pastel-menu .pastel-menu__separator'),
      /margin: var\(--pastel-space-1\) 0/,
    );
  });

  test('in plain HTML, an anchored menu sits under its trigger where the browser can', () => {
    assert.match(
      css,
      /@supports \(position-area: block-end\) \{[\s\S]*\.pastel-menu--anchored \{[\s\S]*position-anchor: var\(--pastel-anchor\)/,
    );
    assert.match(css, /position-try-fallbacks: flip-block, flip-inline/);
    assert.match(css, /anchor-name: var\(--pastel-anchor\)/);
  });

  test('in forced colors, the menu keeps an outline and the focused item shows', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*border-color: CanvasText[\s\S]*Highlight/,
    );
  });
});

describe('tooltip', () => {
  let css = '';
  before(async () => {
    css = await read('tooltip.css');
  });

  test('a tooltip is a small dark label, free of the popover defaults', () => {
    const tip = rules(css, '.pastel-tooltip');
    assert.match(tip, /margin: 0/);
    assert.match(tip, /inset: auto/);
    assert.match(tip, /border: 0/);
    assert.match(tip, /background: var\(--pastel-ink\)/);
    assert.match(tip, /color: var\(--pastel-surface\)/);
    assert.match(tip, /font-size: var\(--pastel-text-sm\)/);
    assert.match(tip, /padding: var\(--pastel-space-1\) var\(--pastel-space-2\)/);
    assert.match(tip, /max-width: calc\(var\(--pastel-space-12\) \* 5\.5\)/);
    assert.match(tip, /border-radius: calc\(var\(--pastel-radius-field\) \/ 2\)/);
    assert.match(tip, /pointer-events: none/);
  });

  test('in plain HTML, an anchored tooltip sits above its element where the browser can', () => {
    assert.match(
      css,
      /@supports \(position-area: block-start\) \{[\s\S]*\.pastel-tooltip--anchored \{[\s\S]*position-anchor: var\(--pastel-anchor\)/,
    );
    assert.match(css, /position-area: block-start/);
  });

  test('in forced colors, it keeps an outline in the system colors', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*background: Canvas[\s\S]*color: CanvasText[\s\S]*CanvasText/,
    );
  });
});

describe('link', () => {
  let css = '';
  before(async () => {
    css = await read('link.css');
  });

  test('a link is in the accent color, underlined a little below the text', () => {
    const link = rules(css, '.pastel-link');
    assert.match(link, /color: var\(--pastel-accent\)/);
    assert.match(link, /text-decoration-line: underline/);
    assert.match(link, /text-underline-offset: calc\(var\(--pastel-space-1\) \/ 2\)/);
    assert.match(rules(css, '.pastel-link:hover'), /color: var\(--pastel-accent-hover\)/);
  });

  test('a visited link keeps its color', () => {
    assert.match(rules(css, '.pastel-link:visited'), /color: var\(--pastel-accent\)/);
  });

  test('focus ring uses the tokens', () => {
    const focus = rules(css, '.pastel-link:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
    assert.match(focus, /outline-offset: var\(--pastel-focus-offset\)/);
  });

  test('a muted link is in the text color, accent on hover', () => {
    assert.match(rules(css, '.pastel-link--muted'), /color: var\(--pastel-ink\)/);
    assert.match(rules(css, '.pastel-link--muted:hover'), /color: var\(--pastel-accent-hover\)/);
  });

  test('an external link has a small arrow and a hint only assistive tech reads', () => {
    assert.match(rules(css, '.pastel-link__external'), /width: var\(--pastel-text-sm\)/);
    const hint = rules(css, '.pastel-link__hint');
    assert.match(hint, /position: absolute/);
    assert.match(hint, /clip-path: inset\(50%\)/);
    assert.match(hint, /white-space: nowrap/);
  });
});

describe('separator', () => {
  let css = '';
  before(async () => {
    css = await read('separator.css');
  });

  test('a separator is a thin line with room around it', () => {
    const line = rules(css, '.pastel-separator');
    assert.match(line, /border: 0/);
    assert.match(
      line,
      /border-top: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    assert.match(line, /margin: var\(--pastel-space-4\) 0/);
  });

  test('a vertical separator stands as tall as its row', () => {
    const vertical = rules(css, '.pastel-separator--vertical');
    assert.match(vertical, /border-top: 0/);
    assert.match(
      vertical,
      /border-left: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    assert.match(vertical, /align-self: stretch/);
    assert.match(vertical, /margin: 0 var\(--pastel-space-3\)/);
  });

  test('a labelled separator puts small muted text between two lines', () => {
    const label = rules(css, '.pastel-separator--label');
    assert.match(label, /display: flex/);
    assert.match(label, /border-top: 0/);
    assert.match(label, /color: var\(--pastel-ink-muted\)/);
    assert.match(label, /font-size: var\(--pastel-text-sm\)/);
    assert.match(
      rules(css, '.pastel-separator--label::before'),
      /border-top: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    assert.match(rules(css, '.pastel-separator--label::after'), /flex: 1/);
  });

  test('in forced colors, the line stays visible', () => {
    assert.match(css, /@media \(forced-colors: active\)[\s\S]*CanvasText/);
  });
});

describe('tabs', () => {
  let css = '';
  before(async () => {
    css = await read('tabs.css');
  });

  test('the tabs sit in a row on a thin line, and scroll when there are many', () => {
    const list = rules(css, '.pastel-tabs__list');
    assert.match(list, /display: flex/);
    assert.match(list, /overflow-x: auto/);
    // A line drawn inside the list: the chosen tab's line covers it without overflowing.
    assert.match(
      list,
      /box-shadow: inset 0 calc\(var\(--pastel-border-width-default\) \* -1\) 0 var\(--pastel-border\)/,
    );
    // Forced colors drop shadows: only there does the list get a border.
    const main = css.match(/\.pastel-tabs__list \{[^}]*\}/)?.[0] ?? '';
    assert.doesNotMatch(main, /border-bottom/);
    assert.doesNotMatch(rules(css, '.pastel-tabs__tab'), /margin-bottom/);
  });

  test('a tab is as tall as a control and muted until chosen', () => {
    const tab = rules(css, '.pastel-tabs__tab');
    assert.match(tab, /min-height: var\(--pastel-control-md\)/);
    assert.match(tab, /color: var\(--pastel-ink-muted\)/);
    assert.match(tab, /white-space: nowrap/);
    assert.match(rules(css, '.pastel-tabs__tab:hover'), /color: var\(--pastel-accent\)/);
    const chosen = rules(css, ".pastel-tabs__tab[aria-selected='true']");
    assert.match(chosen, /color: var\(--pastel-ink\)/);
    assert.match(chosen, /border-bottom-color: var\(--pastel-accent\)/);
    assert.match(tab, /border-bottom: var\(--pastel-border-width-focus\) solid transparent/);
    assert.match(rules(css, '.pastel-tabs__tab:disabled'), /opacity: 0\.5/);
  });

  test('focus ring uses the tokens', () => {
    const focus = rules(css, '.pastel-tabs__tab:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
    assert.match(
      rules(css, '.pastel-tabs__panel:focus-visible'),
      /outline: var\(--pastel-border-width-focus\)/,
    );
  });

  test('a panel has room above and below', () => {
    assert.match(rules(css, '.pastel-tabs__panel'), /padding-block: var\(--pastel-space-4\)/);
  });

  test('in forced colors, the chosen tab keeps its line', () => {
    assert.match(css, /@media \(forced-colors: active\)[\s\S]*border-bottom-color: Highlight/);
    // Forced colors paint a transparent border too: the other tabs hide theirs in the background.
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*\.pastel-tabs__tab \{\s*border-bottom-color: Canvas;/,
    );
  });
});

describe('breadcrumb', () => {
  let css = '';
  before(async () => {
    css = await read('breadcrumb.css');
  });

  test('a breadcrumb is a row of small links that wraps', () => {
    const list = rules(css, '.pastel-breadcrumb__list');
    assert.match(list, /list-style: none/);
    assert.match(list, /margin: 0/);
    assert.match(list, /padding: 0/);
    assert.match(list, /display: flex/);
    assert.match(list, /flex-wrap: wrap/);
    assert.match(list, /font-size: var\(--pastel-text-sm\)/);
  });

  test('a slash, not read aloud, goes between the items', () => {
    const slash = rules(css, '.pastel-breadcrumb__item + .pastel-breadcrumb__item::before');
    assert.match(slash, /content: '\/' \/ ''/);
    assert.match(slash, /color: var\(--pastel-ink-muted\)/);
  });

  test('the current page is in the text color', () => {
    assert.match(
      rules(css, ".pastel-breadcrumb [aria-current='page']"),
      /color: var\(--pastel-ink\)/,
    );
  });
});

describe('pagination', () => {
  let css = '';
  before(async () => {
    css = await read('pagination.css');
  });

  test('pages sit in a row', () => {
    const list = rules(css, '.pastel-pagination__list');
    assert.match(list, /list-style: none/);
    assert.match(list, /display: flex/);
    assert.match(list, /gap: var\(--pastel-space-1\)/);
  });

  test('a page is a link as big as a control', () => {
    const link = rules(css, '.pastel-pagination__link');
    assert.match(link, /min-width: var\(--pastel-control-md\)/);
    assert.match(link, /min-height: var\(--pastel-control-md\)/);
    assert.match(link, /border-radius: var\(--pastel-radius-field\)/);
    assert.match(link, /text-decoration: none/);
    assert.match(
      rules(css, '.pastel-pagination__link:hover'),
      /background: var\(--pastel-accent-soft\)/,
    );
    const focus = rules(css, '.pastel-pagination__link:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
  });

  test('the current page stands out, and an end that goes nowhere is dimmed', () => {
    const current = rules(css, ".pastel-pagination__link[aria-current='page']");
    assert.match(current, /background: var\(--pastel-accent-soft\)/);
    assert.match(current, /font-weight: 600/);
    const off = rules(css, ".pastel-pagination__link[aria-disabled='true']");
    assert.match(off, /opacity: 0\.5/);
    assert.match(off, /pointer-events: none/);
  });

  test('the gap is muted', () => {
    assert.match(rules(css, '.pastel-pagination__gap'), /color: var\(--pastel-ink-muted\)/);
  });

  test('in forced colors, the current page keeps an outline', () => {
    assert.match(css, /@media \(forced-colors: active\)[\s\S]*aria-current[\s\S]*CanvasText/);
  });
});

describe('list', () => {
  let css = '';
  before(async () => {
    css = await read('list.css');
  });

  test('a list has no bullets, and a line between its rows', () => {
    const list = rules(css, '.pastel-list');
    assert.match(list, /list-style: none/);
    assert.match(list, /margin: 0/);
    assert.match(list, /padding: 0/);
    assert.match(
      rules(css, '.pastel-list__item + .pastel-list__item'),
      /border-top: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
  });

  test('a row puts its start, its text and its end side by side', () => {
    // Flex, not a grid: a row without a start or an end leaves no empty gap.
    const row = rules(css, '.pastel-list__row');
    assert.match(row, /display: flex/);
    assert.match(row, /align-items: center/);
    assert.match(row, /gap: var\(--pastel-space-3\)/);
    assert.match(row, /padding: var\(--pastel-space-3\)/);
    const content = rules(css, '.pastel-list__content');
    assert.match(content, /flex: 1/);
    assert.match(content, /min-width: 0/);
    assert.match(rules(css, '.pastel-list__end'), /flex: none/);
    assert.match(rules(css, '.pastel-list__start'), /flex: none/);
  });

  test('a title, and a smaller muted description', () => {
    const title = rules(css, '.pastel-list__title');
    assert.match(title, /color: var\(--pastel-ink\)/);
    assert.match(title, /margin: 0/);
    const description = rules(css, '.pastel-list__description');
    assert.match(description, /color: var\(--pastel-ink-muted\)/);
    assert.match(description, /font-size: var\(--pastel-text-sm\)/);
  });

  test('a row that is a link fills the row and lights up', () => {
    const link = rules(css, '.pastel-list__link');
    assert.match(link, /color: inherit/);
    assert.match(link, /text-decoration: none/);
    assert.match(rules(css, '.pastel-list__link:hover'), /background: var\(--pastel-accent-soft\)/);
    const focus = rules(css, '.pastel-list__link:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
    assert.match(focus, /outline-offset: calc\(var\(--pastel-border-width-focus\) \* -1\)/);
  });

  test('in forced colors, a hovered row keeps an outline', () => {
    assert.match(
      css,
      /@media \(forced-colors: active\)[\s\S]*\.pastel-list__link:hover[\s\S]*Highlight/,
    );
  });
});

describe('table', () => {
  let css = '';
  before(async () => {
    css = await read('table.css');
  });

  test('a wide table scrolls sideways in its region, which takes focus', () => {
    const scroll = rules(css, '.pastel-table-scroll');
    assert.match(scroll, /overflow-x: auto/);
    assert.match(scroll, /max-width: 100%/);
    const focus = rules(css, '.pastel-table-scroll:focus-visible');
    assert.match(focus, /outline: var\(--pastel-border-width-focus\) solid var\(--pastel-accent\)/);
  });

  test('a table fills its width in small text, without double lines', () => {
    const table = rules(css, '.pastel-table');
    assert.match(table, /width: 100%/);
    assert.match(table, /border-collapse: collapse/);
    assert.match(table, /font-size: var\(--pastel-text-sm\)/);
  });

  test('the caption sits above, at the start, muted', () => {
    const caption = rules(css, '.pastel-table caption');
    assert.match(caption, /caption-side: top/);
    assert.match(caption, /text-align: start/);
    assert.match(caption, /color: var\(--pastel-ink-muted\)/);
  });

  test('headers are bold, at the start, over a stronger line', () => {
    const th = rules(css, '.pastel-table th');
    assert.match(th, /font-weight: 600/);
    assert.match(th, /text-align: start/);
    assert.match(
      rules(css, '.pastel-table thead th'),
      /border-bottom: var\(--pastel-border-width-default\) solid var\(--pastel-border-strong\)/,
    );
  });

  test('cells have room and a thin line under them', () => {
    const cell = rules(css, '.pastel-table td');
    // Text, badges and buttons in a row line up on their first line.
    assert.match(cell, /vertical-align: baseline/);
    assert.match(cell, /padding: var\(--pastel-space-2\) var\(--pastel-space-3\)/);
    assert.match(
      cell,
      /border-bottom: var\(--pastel-border-width-default\) solid var\(--pastel-border\)/,
    );
    assert.match(
      rules(css, '.pastel-table--compact td'),
      /padding: var\(--pastel-space-1\) var\(--pastel-space-2\)/,
    );
  });

  test('numbers line up at the end', () => {
    const num = rules(css, '.pastel-table__num');
    assert.match(num, /text-align: end/);
    assert.match(num, /font-variant-numeric: tabular-nums/);
  });

  test('in forced colors, the lines stay visible', () => {
    assert.match(css, /@media \(forced-colors: active\)[\s\S]*CanvasText/);
  });
});

describe('badge', () => {
  test('has the four tones', async () => {
    const css = await read('badge.css');
    for (const tone of ['success', 'warning', 'danger', 'info']) {
      assert.match(css, new RegExp(`\\.pastel-badge--${tone}`));
    }
  });
});

describe('card', () => {
  test('exists', async () => {
    assert.match(await read('card.css'), /\.pastel-card/);
  });
});

describe('avatar', () => {
  let css = '';
  before(async () => {
    css = await read('avatar.css');
  });

  test('is medium by default, with small and large sizes', () => {
    assert.match(css, /\.pastel-avatar \{[^}]*--pastel-avatar-size: var\(--pastel-control-md\)/);
    for (const size of ['sm', 'lg']) {
      assert.match(
        css,
        new RegExp(
          `\\.pastel-avatar--${size} \\{[^}]*--pastel-avatar-size: var\\(--pastel-control-${size}\\)`,
        ),
        size,
      );
    }
  });

  test('takes its size from the variable', () => {
    assert.match(css, /width: var\(--pastel-avatar-size\)/);
    assert.match(css, /height: var\(--pastel-avatar-size\)/);
  });

  test('initials grow with the avatar', () => {
    assert.match(css, /font-size: calc\(var\(--pastel-avatar-size\) \* [\d.]+\)/);
  });

  test('is a circle that keeps its content inside', () => {
    assert.match(css, /border-radius: var\(--pastel-radius-pill\)/);
    assert.match(css, /overflow: hidden/);
    assert.match(css, /white-space: nowrap/);
  });

  test('lines up with the text around it, with or without a picture', () => {
    assert.match(css, /\.pastel-avatar \{[^}]*vertical-align: middle/);
  });

  test('the image fills the circle', () => {
    assert.match(css, /\.pastel-avatar__image \{[^}]*object-fit: cover/);
    assert.match(css, /\.pastel-avatar__image \{[^}]*width: 100%/);
  });
});
