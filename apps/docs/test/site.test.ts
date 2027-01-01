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

test('the code of the guide is shown as written', async () => {
  // The copy button of each block holds its code, with line breaks as DEL
  const codes = (html: string) =>
    [...html.matchAll(/data-code="([^"]*)"/g)].map(([, code]) =>
      code!
        .replaceAll('\x7f', '\n')
        .replaceAll('&quot;', '"')
        .replaceAll('&#x27;', "'")
        .replaceAll('&#x26;', '&'),
    );
  const install = await read('usage/install/index.html');
  assert.ok(install.includes('<pre data-language="svelte"'));
  assert.ok(
    codes(install).some((code) =>
      code.includes('<Button variant="primary" onclick={save}>Save</Button>'),
    ),
  );
  assert.ok(
    codes(await read('usage/themes/index.html')).includes(
      '<html data-theme="dark">\n<!-- or -->\n<html class="dark">',
    ),
  );
});

const pages = ['colors', 'radii', 'spaces', 'typography', 'borders-focus', 'control-heights'];

test('the six Foundations pages exist, in the sidebar after Usage', async () => {
  for (const page of pages) {
    assert.ok((await read(`foundations/${page}/index.html`)).length > 0, page);
  }
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const wanted = [
    'Overriding styles',
    'Foundations',
    'Colors',
    'Radii',
    'Spaces',
    'Typography',
    'Borders &amp; focus',
    'Control heights',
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

test('Colors has one swatch per color, with its variable and both values', async () => {
  const {colorRows} = await import('../src/tokens.ts');
  const html = await read('foundations/colors/index.html');
  const swatches = html.split('class="swatch"').length - 1;
  assert.equal(swatches, colorRows.length);
  for (const row of colorRows) {
    assert.ok(html.includes(`var(${row.variable})`), row.variable);
    assert.ok(html.includes(row.light), `${row.name} light`);
    assert.ok(html.includes(row.dark), `${row.name} dark`);
  }
});

test('Colors has one contrast row per pair, with both ratios', async () => {
  const {contrastRows} = await import('../src/tokens.ts');
  const html = await read('foundations/colors/index.html');
  const body = html.slice(html.indexOf('class="contrast"'));
  assert.equal(body.split('<tr').length - 2, contrastRows.length);
  for (const row of contrastRows) {
    const tr = body
      .split('<tr')
      .find(
        (part) =>
          part.includes(`>${row.foreground}</code>`) && part.includes(`>${row.background}</code>`),
      );
    assert.ok(
      tr?.includes(`>${row.light.toFixed(2)}</td><td`) &&
        tr.includes(`>${row.dark.toFixed(2)}</td>`),
      `${row.foreground}/${row.background}`,
    );
  }
  for (const row of contrastRows) {
    assert.ok(body.includes(`>${row.light.toFixed(2)}</td>`), `${row.foreground} light`);
    assert.ok(body.includes(`>${row.dark.toFixed(2)}</td>`), `${row.foreground} dark`);
  }
});

test('Radii has one row per radius, with its variable and value', async () => {
  const {radiusRows} = await import('../src/tokens.ts');
  const html = await read('foundations/radii/index.html');
  for (const row of radiusRows) {
    assert.ok(html.includes(`var(${row.variable})`), row.variable);
    assert.ok(html.includes(row.value), row.value);
  }
});
