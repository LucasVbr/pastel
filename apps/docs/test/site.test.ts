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

// The copy button of each code block holds its code, with line breaks as DEL
const codes = (html: string) =>
  [...html.matchAll(/data-code="([^"]*)"/g)].map(([, code]) =>
    code!
      .replaceAll('\x7f', '\n')
      .replaceAll('&quot;', '"')
      .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16))),
  );

test('the code of the guide is shown as written', async () => {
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

/** The examples of a page, by id in the order of the page, each with its HTML */
function examples(html: string) {
  const starts = [...html.matchAll(/<section class="example" id="example-([^"]+)"/g)];
  return starts.map((start, index) => ({
    id: start[1]!,
    html: html.slice(start.index, starts[index + 1]?.index ?? html.indexOf('</main>')),
  }));
}

/** src/examples/button/Variants.svelte for ('button', 'variants') */
const exampleFile = (component: string, id: string) =>
  readFile(
    new URL(
      `../src/examples/${component}/${id.replace(/(?:^|-)(.)/g, (_, letter: string) => letter.toUpperCase())}.svelte`,
      import.meta.url,
    ),
    'utf8',
  );

test('Button has its six examples, each live and with the code of its file', async () => {
  const found = examples(await read('components/button/index.html'));
  assert.deepEqual(
    found.map(({id}) => id),
    ['playground', 'variants', 'sizes', 'icon', 'link', 'disabled'],
  );
  for (const {id, html} of found) {
    assert.equal(html.split('<astro-island').length - 1, 1, `${id}: one island`);
    assert.ok(html.includes('<pre data-language="svelte"'), `${id}: Svelte code`);
    assert.equal(codes(html)[0], (await exampleFile('button', id)).trimEnd(), `${id}: Svelte code`);
  }
});

test('the HTML of each Button example is the one of src/html.ts', async () => {
  const {buttonHtml} = await import('../src/html.ts');
  const wanted: Record<string, string> = {
    playground: buttonHtml({variant: 'default', size: 'md', disabled: false, text: 'Save'}),
    variants: [
      buttonHtml({variant: 'primary', text: 'Save'}),
      buttonHtml({variant: 'outline', text: 'Cancel'}),
      buttonHtml({text: 'More'}),
    ].join('\n'),
    sizes: [
      buttonHtml({variant: 'primary', size: 'sm', text: 'Small'}),
      buttonHtml({variant: 'primary', text: 'Medium'}),
      buttonHtml({variant: 'primary', size: 'lg', text: 'Large'}),
    ].join('\n'),
    icon: buttonHtml({
      icon: true,
      label: 'Close',
      text: '<svg viewBox="0 0 24 24" aria-hidden="true">…</svg>',
    }),
    link: buttonHtml({href: 'https://github.com/LucasVbr/pastel', text: 'See the code'}),
    disabled: [
      buttonHtml({variant: 'primary', disabled: true, text: 'Save'}),
      buttonHtml({variant: 'outline', href: '/', disabled: true, text: 'Disabled link'}),
    ].join('\n'),
  };
  const found = examples(await read('components/button/index.html'));
  assert.equal(found.length, Object.keys(wanted).length);
  for (const {id, html} of found) {
    assert.ok(html.includes('<pre data-language="html"'), `${id}: HTML code`);
    assert.equal(codes(html)[1], wanted[id], `${id}: HTML code`);
  }
});

test('the sidebar lists Button in Components, after the Foundations', async () => {
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const positions = ['Control heights', 'Components', 'Button'].map((label) =>
    sidebar.indexOf(`>${label}</span>`),
  );
  assert.ok(
    positions.every((position) => position >= 0),
    `missing in ${positions}`,
  );
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
  );
});

test('the Button page links to Field, whose page exists', async () => {
  assert.ok(
    (await read('components/button/index.html')).includes('href="/pastel/components/field/"'),
  );
});

// The stories of each page, in the order of the page
const stories: Record<string, string[]> = {
  badge: ['playground', 'tones'],
  card: ['playground'],
  field: ['playground', 'sizes', 'hint', 'error', 'disabled'],
  textarea: ['playground', 'sizes', 'error'],
  select: ['playground', 'sizes', 'error', 'disabled'],
  checkbox: ['playground', 'states', 'error'],
  radio: ['playground', 'disabled', 'error'],
  switch: ['playground', 'states', 'error'],
  alert: ['playground', 'tones', 'dismissible'],
  toast: ['playground'],
  spinner: ['playground', 'sizes'],
  progress: ['playground', 'indeterminate'],
  dialog: ['playground', 'confirm', 'form'],
  menu: ['playground', 'icon', 'danger'],
  tooltip: ['playground'],
  avatar: ['playground', 'image', 'initials', 'broken-image', 'sizes', 'custom-size'],
  link: ['playground', 'in-a-paragraph', 'muted', 'external'],
  separator: ['playground', 'vertical', 'label'],
  tabs: ['playground', 'disabled', 'many-tabs'],
  breadcrumb: ['playground', 'long'],
  pagination: ['playground', 'long'],
  list: ['playground', 'settings', 'links'],
  table: ['playground', 'compact', 'wide'],
};

test('each component has its page, with one live section per story', async () => {
  for (const [component, ids] of Object.entries(stories)) {
    const found = examples(await read(`components/${component}/index.html`));
    assert.deepEqual(
      found.map(({id}) => id),
      ids,
      component,
    );
    for (const {id, html} of found) {
      assert.equal(html.split('<astro-island').length - 1, 1, `${component} ${id}: one island`);
      assert.equal(
        codes(html)[0],
        (await exampleFile(component, id)).trimEnd(),
        `${component} ${id}: Svelte code`,
      );
      assert.ok(codes(html)[1]?.includes('<'), `${component} ${id}: HTML code`);
    }
  }
});

test('every example section of every component page has its file, and every file its section', async () => {
  const pages = (await readdir(new URL('components/', dist), {withFileTypes: true}))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  assert.ok(pages.includes('button') && pages.includes('switch'));
  for (const page of pages) {
    const ids = examples(await read(`components/${page}/index.html`)).map(({id}) => id);
    const files = (await readdir(new URL(`../src/examples/${page}/`, import.meta.url)))
      .filter((file) => file.endsWith('.svelte'))
      .sort();
    const pascal = (id: string) =>
      `${id.replace(/(?:^|-)(.)/g, (_, letter: string) => letter.toUpperCase())}.svelte`;
    assert.deepEqual(ids.map(pascal).sort(), files, page);
  }
});

test('the sidebar lists the form components, in order', async () => {
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const wanted = [
    'Button',
    'Badge',
    'Card',
    'Field',
    'Textarea',
    'Select',
    'Checkbox',
    'Radio',
    'Switch',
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

test('the Card page keeps its lead-in to the HTML', async () => {
  assert.ok((await read('components/card/index.html')).includes('In HTML, a card is:'));
});

test('the sidebar lists the feedback and overlay components, in order', async () => {
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const wanted = ['Switch', 'Alert', 'Toast', 'Spinner', 'Progress', 'Dialog', 'Menu', 'Tooltip'];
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

test('the sidebar lists the navigation and data components, in order', async () => {
  const html = await read('usage/install/index.html');
  const sidebar = html.slice(html.indexOf('<ul class="top-level'));
  const wanted = [
    'Tooltip',
    'Avatar',
    'Link',
    'Separator',
    'Tabs',
    'Breadcrumb',
    'Pagination',
    'List',
    'Table',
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

test('the pages of the navigation and data components keep their lead-ins, and link to each other', async () => {
  const tabs = await read('components/tabs/index.html');
  assert.ok(tabs.includes('Four parts work together'));
  assert.ok(tabs.includes('href="/pastel/components/select/"'));
  assert.ok((await read('components/pagination/index.html')).includes('With SvelteKit:'));
  assert.ok(
    (await read('components/list/index.html')).includes('href="/pastel/components/table/"'),
  );
  assert.ok(
    (await read('components/table/index.html')).includes('href="/pastel/components/list/"'),
  );
  assert.ok(
    (await read('components/breadcrumb/index.html')).includes('href="/pastel/components/link/"'),
  );
  assert.ok(
    (await read('components/link/index.html')).includes('href="/pastel/components/button/"'),
  );
});

test('the Avatar examples load their picture from the page, not from another origin', async () => {
  const html = await read('components/avatar/index.html');
  assert.ok(html.includes('<img class="pastel-avatar__image" src="data:image/svg+xml,'));
  assert.ok(!/<img[^>]*src="https?:/.test(html));
});

test('the Icon example of Menu shows the HTML of an icon button', async () => {
  const found = examples(await read('components/menu/index.html'));
  const icon = found.find(({id}) => id === 'icon')!;
  const html = codes(icon.html)[1]!;
  assert.ok(html.includes('pastel-button--icon'), html);
  assert.ok(html.includes('aria-label="More actions"'), html);
  assert.ok(html.includes('<svg'), html);
});

test('the Pagination links come back to their example, not to the top of the page', async () => {
  const found = examples(await read('components/pagination/index.html'));
  for (const id of ['playground', 'long']) {
    const section = found.find((example) => example.id === id)!;
    const live = section.html.slice(0, section.html.indexOf('<pre'));
    const hrefs = [...live.matchAll(/href="([^"]*\?page=[^"]*)"/g)].map(([, href]) => href!);
    assert.ok(hrefs.length > 0, id);
    for (const href of hrefs) assert.ok(href.endsWith(`#example-${id}`), `${id}: ${href}`);
    // The HTML tab follows the file
    assert.ok(codes(section.html)[1]!.includes(`#example-${id}"`), `${id}: HTML tab`);
  }
});
