import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {test} from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = (path: string) => readFile(new URL(path, dist), 'utf8');

test('the Introduction has the title and the first sentence', async () => {
  const html = await read('index.html');
  assert.match(html, /<title>[^<]*Pastel[^<]*<\/title>/);
  assert.ok(html.includes('A quiet, rounded design system.'));
});

test('the five Usage pages exist', async () => {
  for (const slug of ['install', 'tailwind', 'themes', 'font', 'overriding']) {
    assert.ok((await read(`usage/${slug}/index.html`)).length > 0, slug);
  }
});

test('the sidebar lists the Introduction, then the Usage pages, in order', async () => {
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const wanted = [
    'Introduction',
    'Install &amp; import',
    'Tailwind 4',
    'Themes',
    'Font',
    'Overriding styles',
  ];
  const positions = wanted.map((label) => sidebar.indexOf(`>${label}</span>`));
  assert.ok(
    positions.every((position) => position >= 0),
    `missing in ${positions}`,
  );
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
  );
});

test('no page mentions Storybook or its leftovers', async () => {
  const files = (await readdir(dist, {recursive: true, encoding: 'utf8'})).filter((file) =>
    file.endsWith('.html'),
  );
  assert.ok(files.length > 0);
  for (const file of files) {
    const html = await read(file);
    for (const word of ['?path=', 'Storybook', 'Show code']) {
      assert.ok(!html.includes(word), `${file} contains ${word}`);
    }
  }
});
