import assert from 'node:assert/strict';
import {describe, test} from 'node:test';
import {colors} from '../src/tokens.ts';

type Color = keyof typeof colors;

/** Relative luminance, as defined by WCAG 2. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

const texts: Color[] = ['ink', 'ink-muted', 'accent', 'danger', 'success', 'warning'];
const backgrounds: Color[] = ['background', 'surface', 'accent-soft'];

/** Foreground, background and the ratio required by WCAG AA. */
const pairs: [Color, Color, number][] = [
  ...texts.flatMap((text) => backgrounds.map((bg): [Color, Color, number] => [text, bg, 4.5])),
  ['on-accent', 'accent', 4.5],
  ['on-accent', 'accent-hover', 4.5],
  ['border-strong', 'background', 3],
  ['border-strong', 'surface', 3],
];

for (const theme of ['light', 'dark'] as const) {
  describe(`${theme} theme`, () => {
    for (const [foreground, background, required] of pairs) {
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
