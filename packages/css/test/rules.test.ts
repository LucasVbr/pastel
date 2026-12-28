import assert from 'node:assert/strict';
import {describe, test} from 'node:test';
import {pastelCss} from '../../tokens/src/css.ts';
import {components, sources} from './helpers.ts';

const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

describe('every variable exists in the tokens', async () => {
  const tokens = pastelCss();
  for (const {name, css} of await sources()) {
    test(name, () => {
      for (const [, variable] of css.matchAll(/var\((--pastel-[\w-]+)/g)) {
        assert.ok(tokens.includes(`  ${variable}: `), `${variable} is not a token`);
      }
    });
  }
});

describe('no hard-coded colors', async () => {
  for (const {name, css} of await sources()) {
    test(name, () => {
      assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|oklch\(/i);
    });
  }
});

const hardCodedLength = /(?<![\w-])\d*\.?\d+(px|rem|em)\b/;

test('the length rule only catches lengths', () => {
  assert.match('padding: 0.125rem;', hardCodedLength);
  assert.match('border: 1px solid;', hardCodedLength);
  assert.doesNotMatch('opacity: 0.5; font-weight: 500; margin: 0;', hardCodedLength);
  assert.doesNotMatch('padding: var(--pastel-space-1);', hardCodedLength);
});

describe('no hard-coded lengths', async () => {
  for (const {name, css} of await components()) {
    test(name, () => {
      assert.doesNotMatch(withoutComments(css), hardCodedLength);
    });
  }
});

describe('index imports every component', async () => {
  const index = (await sources()).find(({name}) => name === 'index.css');
  for (const {name} of await components()) {
    test(name, () => {
      assert.ok(index?.css.includes(`@import './${name}';`), `${name} is not imported`);
    });
  }
});

describe('every class is prefixed', async () => {
  for (const {name, css} of await components()) {
    test(name, () => {
      const selectors = withoutComments(css)
        .replace(/^\s*@import.*$/gm, '')
        .replace(/:\s[^;{}]*;/g, '');
      for (const [, className] of selectors.matchAll(/\.(-?[a-z][\w-]*)/g)) {
        assert.ok(className.startsWith('pastel-'), `.${className} is not prefixed`);
      }
    });
  }
});

describe('rules live in the pastel layer', async () => {
  for (const {name, css} of await components()) {
    test(name, () => {
      const body = withoutComments(css).trim();
      assert.ok(body.startsWith('@layer pastel {'), 'must start with @layer pastel {');
      assert.ok(body.endsWith('}'), 'must end with }');

      let depth = 0;
      for (const [index, char] of [...body].entries()) {
        if (char === '{') depth++;
        if (char === '}') depth--;
        assert.ok(depth >= 0, 'unbalanced braces');
        if (char === '}' && depth === 0) {
          assert.equal(index, body.length - 1, 'rules found outside the layer');
        }
      }
      assert.equal(depth, 0, 'unbalanced braces');
    });
  }
});
