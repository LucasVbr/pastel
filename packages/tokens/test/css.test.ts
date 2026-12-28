import assert from 'node:assert/strict';
import {test} from 'node:test';
import {pastelCss, tailwindCss} from '../src/css.ts';
import {borderWidths, colors, controlHeights, focusOffset} from '../src/tokens.ts';

test('every color has a light and a dark value', () => {
  for (const [name, {light, dark}] of Object.entries(colors)) {
    assert.ok(pastelCss().includes(`  --pastel-${name}: light-dark(${light}, ${dark});`));
  }
});

test('the Tailwind theme only uses variables that exist', () => {
  const used = [...tailwindCss().matchAll(/var\((--[\w-]+)\)/g)].map(([, name]) => name);

  assert.ok(used.length > 0);
  for (const name of used) assert.ok(pastelCss().includes(`  ${name}: `), name);
});

test('size tokens are variables', () => {
  for (const [name, value] of Object.entries(borderWidths)) {
    assert.ok(pastelCss().includes(`  --pastel-border-width-${name}: ${value};`), name);
  }
  for (const [name, value] of Object.entries(controlHeights)) {
    assert.ok(pastelCss().includes(`  --pastel-control-${name}: ${value};`), name);
  }
  assert.ok(pastelCss().includes(`  --pastel-focus-offset: ${focusOffset};`));
});
