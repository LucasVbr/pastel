// @vitest-environment node
import {readFile} from 'node:fs/promises';
import {expect, test} from 'vitest';

// Read as text: importing it would need the tokens' build output.
const index = await readFile(new URL('../src/lib/index.ts', import.meta.url), 'utf8');

test('loads the styles', () => {
  expect(index).toContain("import '@lucasvbr/pastel-tokens';");
  expect(index).toContain("import '@lucasvbr/pastel-css';");
});

test('exports every component', () => {
  for (const name of ['Button', 'Field', 'Badge', 'Card']) {
    expect(index).toContain(`export {default as ${name}} from './${name}.svelte';`);
  }
});
