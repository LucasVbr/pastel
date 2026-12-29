// @vitest-environment node
import {readFile} from 'node:fs/promises';
import {expect, test} from 'vitest';

const index = await readFile(new URL('../src/lib/index.ts', import.meta.url), 'utf8');

test('leaves the stylesheets to the app', () => {
  // The app imports the tokens and the styles itself, in its own layer order:
  // importing them here too would load them a second time, after the app's CSS.
  expect(index).not.toContain("import '@lucasvbr/pastel-tokens';");
  expect(index).not.toContain("import '@lucasvbr/pastel-css';");
});

test('exports every component', () => {
  for (const name of [
    'Button',
    'Field',
    'Badge',
    'Card',
    'Avatar',
    'Textarea',
    'Select',
    'Checkbox',
    'RadioGroup',
    'Radio',
    'Switch',
    'Alert',
    'Spinner',
    'Progress',
    'Toaster',
    'Dialog',
    'Menu',
    'MenuItem',
    'MenuSeparator',
    'Tooltip',
    'Link',
    'Separator',
    'Tabs',
    'TabList',
    'Tab',
    'TabPanel',
    'Breadcrumb',
    'Pagination',
    'List',
    'ListItem',
    'Table',
  ]) {
    expect(index).toContain(`export {default as ${name}} from './${name}.svelte';`);
  }
});

test('exports the toast functions and types', () => {
  expect(index).toContain(
    "export {dismissToast, toast, type Toast, type ToastOptions} from './toast.svelte.ts';",
  );
});

test('bundlers may drop the entry point when nothing from it is used', async () => {
  const {sideEffects} = JSON.parse(
    await readFile(new URL('../package.json', import.meta.url), 'utf8'),
  );
  expect(sideEffects).toEqual(['**/*.css']);
});
