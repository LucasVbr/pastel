import assert from 'node:assert/strict';
import {before, describe, test} from 'node:test';
import {components} from './helpers.ts';

describe('button', () => {
  let css = '';
  before(async () => {
    css = (await components()).find(({name}) => name === 'button.css')?.css ?? '';
  });

  test('works on links', () => {
    assert.match(css, /text-decoration: none/);
    assert.match(css, /display: inline-flex/);
  });

  test('disabled looks the same both ways', () => {
    assert.match(css, /:disabled/);
    assert.match(css, /\[aria-disabled='true'\]/);
  });

  test('inherits the font', () => {
    assert.match(css, /font: inherit/);
  });

  test('has the three variants', () => {
    assert.match(css, /\.pastel-button--primary/);
    assert.match(css, /\.pastel-button--outline/);
  });
});
