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
    button: ['docs', 'playground', 'variants', 'sizes', 'link', 'disabled'],
    badge: ['docs', 'playground', 'tones'],
    card: ['docs', 'playground'],
    field: ['docs', 'playground', 'sizes', 'disabled'],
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
