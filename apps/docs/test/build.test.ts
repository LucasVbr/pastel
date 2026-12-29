import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';

/** Ids of every docs page and story in the static build. */
async function storyIds(): Promise<string[]> {
  const index = JSON.parse(
    await readFile(new URL('../storybook-static/index.json', import.meta.url), 'utf8'),
  );
  return Object.keys(index.entries);
}

test('Introduction is in the build', async () => {
  assert.ok((await storyIds()).includes('introduction--docs'));
});

test('every Foundations page is in the build', async () => {
  const ids = await storyIds();
  for (const page of [
    'colors',
    'radii',
    'spaces',
    'typography',
    'borders-focus',
    'control-heights',
  ]) {
    assert.ok(ids.includes(`foundations-${page}--docs`), `foundations-${page}--docs is missing`);
  }
});

test('every component page and story is in the build', async () => {
  const ids = await storyIds();
  const expected = {
    button: ['docs', 'playground', 'variants', 'sizes', 'icon', 'link', 'disabled'],
    badge: ['docs', 'playground', 'tones'],
    card: ['docs', 'playground'],
    field: ['docs', 'playground', 'sizes', 'hint', 'error', 'disabled'],
    textarea: ['docs', 'playground', 'sizes', 'error'],
    select: ['docs', 'playground', 'sizes', 'error', 'disabled'],
    checkbox: ['docs', 'playground', 'states', 'error'],
    radio: ['docs', 'playground', 'disabled', 'error'],
    switch: ['docs', 'playground', 'states', 'error'],
    alert: ['docs', 'playground', 'tones', 'dismissible'],
    dialog: ['docs', 'playground', 'confirm', 'form'],
    menu: ['docs', 'playground', 'icon', 'danger'],
    tooltip: ['docs', 'playground'],
    toast: ['docs', 'playground'],
    spinner: ['docs', 'playground', 'sizes'],
    progress: ['docs', 'playground', 'indeterminate'],
    link: ['docs', 'playground', 'muted', 'external', 'in-a-paragraph'],
    separator: ['docs', 'playground', 'vertical', 'label'],
    tabs: ['docs', 'playground', 'disabled', 'many-tabs'],
    breadcrumb: ['docs', 'playground', 'long'],
    pagination: ['docs', 'playground', 'long'],
    list: ['docs', 'playground', 'settings', 'links'],
    table: ['docs', 'playground', 'compact', 'wide'],
    avatar: ['docs', 'playground', 'image', 'initials', 'broken-image', 'sizes', 'custom-size'],
  };
  for (const [component, stories] of Object.entries(expected)) {
    for (const story of stories) {
      const id = `components-${component}--${story}`;
      assert.ok(ids.includes(id), `${id} is missing`);
    }
  }
});

test('every Usage page is in the build', async () => {
  const ids = await storyIds();
  for (const page of ['install-import', 'tailwind-4', 'themes', 'font', 'overriding-styles']) {
    assert.ok(ids.includes(`usage-${page}--docs`), `usage-${page}--docs is missing`);
  }
});

test('the sidebar reads Introduction, Usage, Foundations, Components', async () => {
  const sections = (await storyIds())
    .filter((id) => id.endsWith('--docs'))
    .map((id) => id.split('-')[0]);
  const order = sections.filter((section, i) => section !== sections[i - 1]);
  assert.deepEqual(order, ['introduction', 'usage', 'foundations', 'components']);
});

test('Markdown tables become HTML tables', async () => {
  const assets = new URL('../storybook-static/assets/', import.meta.url);
  const {readdir} = await import('node:fs/promises');
  const file = (await readdir(assets)).find((name) => name.startsWith('Introduction-'));
  assert.ok(file, 'the Introduction chunk is missing');
  const code = await readFile(new URL(file, assets), 'utf8');
  assert.match(code, /\btable\b/);
  assert.doesNotMatch(code, /\| Package \| Content \|/);
});
