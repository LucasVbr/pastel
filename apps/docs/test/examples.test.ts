import {render} from '@testing-library/svelte';
import type {Component} from 'svelte';
import {describe, expect, test} from 'vitest';

// Every example of the site: src/examples/<component>/<Story>.svelte
const components = import.meta.glob<Component>('../src/examples/*/*.svelte', {
  eager: true,
  import: 'default',
});
const sources = import.meta.glob<string>('../src/examples/*/*.svelte', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const files = Object.keys(components);

test('there are examples', () => {
  expect(files.length).toBeGreaterThan(0);
  expect(Object.keys(sources)).toEqual(files);
});

describe.each(files)('%s', (file) => {
  test('renders without error', () => {
    const {container} = render(components[file]!);
    expect(container.innerHTML.trim()).not.toBe('');
  });

  // The code shown is what a reader copies: nothing internal to the site
  test('imports only Pastel, Svelte and files of its own folder', () => {
    const imports = [...sources[file]!.matchAll(/\bimport\b[^'"]*['"]([^'"]+)['"]/g)].map(
      ([, from]) => from!,
    );
    for (const from of imports) {
      expect(
        from === '@lucasvbr/pastel-svelte' ||
          from === 'svelte' ||
          from.startsWith('svelte/') ||
          /^\.\/[^/]+$/.test(from),
        `${file} imports ${from}`,
      ).toBe(true);
    }
  });
});
