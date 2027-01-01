import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';
import {redirectFor} from '../src/redirects.ts';

const dist = new URL('../dist/', import.meta.url).pathname;
const ids: string[] = JSON.parse(
  readFileSync(new URL('./storybook-ids.json', import.meta.url), 'utf8'),
);

test("the ids of today's Storybook are 107", () => {
  assert.equal(ids.length, 107);
});

test('five known ids', () => {
  assert.equal(redirectFor('usage-install-import--docs'), '/pastel/usage/install/');
  assert.equal(redirectFor('components-dialog--form'), '/pastel/components/dialog/#example-form');
  assert.equal(redirectFor('components-dialog--playground'), '/pastel/components/dialog/');
  assert.equal(redirectFor('introduction--docs'), '/pastel/');
  assert.equal(redirectFor('nothing-here--docs'), '/pastel/');
});

test('every old id leads to a page of the build, and a story to an example on it', () => {
  for (const id of ids) {
    const [path, anchor] = redirectFor(id).split('#');
    const file = dist + path!.slice('/pastel/'.length) + 'index.html';
    assert.ok(existsSync(file), `${id}: ${path} is not in dist/`);
    if (anchor) {
      assert.ok(
        readFileSync(file, 'utf8').includes(` id="${anchor}"`),
        `${id}: #${anchor} is not on ${path}`,
      );
    }
    if (id.endsWith('--docs')) assert.ok(!anchor, `${id} goes to the top of its page`);
  }
});

test('only the introduction goes to the root', () => {
  for (const id of ids) {
    if (redirectFor(id) === '/pastel/') assert.ok(id.startsWith('introduction--'), id);
  }
});
