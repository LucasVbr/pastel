import {expect, test} from 'vitest';
import {textPairs} from '../../../packages/tokens/src/contrast.ts';
import {colors, spaces} from '../../../packages/tokens/src/tokens.ts';
import {
  colorRows,
  contrastRows,
  controlHeightRows,
  focusOffsetRow,
  radiusRows,
  spaceRows,
} from '../src/tokens.ts';

test('one color row per color token', () => {
  expect(colorRows.map((row) => row.name)).toEqual(Object.keys(colors));
  expect(colorRows.find((row) => row.name === 'accent')).toEqual({
    name: 'accent',
    variable: '--pastel-accent',
    light: '#3F6382',
    dark: '#9DBBD3',
  });
});

test('every size token has a row', () => {
  expect(spaceRows.map((row) => row.name)).toEqual(Object.keys(spaces));
  expect(radiusRows[0]).toEqual({
    name: 'field',
    variable: '--pastel-radius-field',
    value: '0.75rem',
  });
  expect(controlHeightRows.map((row) => row.variable)).toEqual([
    '--pastel-control-sm',
    '--pastel-control-md',
    '--pastel-control-lg',
  ]);
  expect(focusOffsetRow).toEqual({
    name: 'focus-offset',
    variable: '--pastel-focus-offset',
    value: '2px',
  });
});

test('contrast rows cover every pair, rounded to 2 decimals', () => {
  expect(contrastRows).toHaveLength(textPairs.length);
  for (const row of contrastRows) {
    expect(row.light).toBe(Math.round(row.light * 100) / 100);
    expect(row.dark).toBe(Math.round(row.dark * 100) / 100);
  }
  expect(contrastRows[0]).toMatchObject({
    foreground: 'ink',
    background: 'background',
    required: 4.5,
  });
});
