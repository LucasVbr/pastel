import assert from 'node:assert/strict';
import {describe, test} from 'node:test';
import {contrast, textPairs} from '../src/contrast.ts';
import {colors} from '../src/tokens.ts';

for (const theme of ['light', 'dark'] as const) {
  describe(`${theme} theme`, () => {
    for (const [foreground, background, required] of textPairs) {
      test(`${foreground} on ${background}`, () => {
        const ratio = contrast(colors[foreground][theme], colors[background][theme]);
        assert.ok(ratio >= required, `${ratio.toFixed(2)} is below ${required}`);
      });
    }
  });
}

test('contrast matches the WCAG reference', () => {
  assert.equal(contrast('#000000', '#FFFFFF'), 21);
});
