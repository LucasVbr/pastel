// @vitest-environment node
import {expect, test} from 'vitest';
import {withoutStyleImports} from '../scripts/clean-types.ts';

test('the published types drop the stylesheet imports', () => {
  const dts = [
    "import '@lucasvbr/pastel-tokens';",
    "import '@lucasvbr/pastel-css';",
    "export { default as Button } from './Button.svelte';",
    '',
  ].join('\n');
  expect(withoutStyleImports(dts)).toBe("export { default as Button } from './Button.svelte';\n");
});
