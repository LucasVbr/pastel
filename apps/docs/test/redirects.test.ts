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

// build/redirects.conf, written by `npm run build-site`: the nginx maps of the old addresses.
const conf = readFileSync(new URL('../build/redirects.conf', import.meta.url), 'utf8');

/** The entries of one map: its default and its `"key" "target";` lines */
function mapOf(name: string): {default: string; entries: Map<string, string>} {
  const body = new RegExp('map \\$arg_\\w+ \\$' + name + ' \\{([^}]*)\\}').exec(conf)?.[1];
  assert.ok(body, `map ${name} is missing`);
  const entries = new Map<string, string>();
  let fallback = '';
  for (const [, key, target] of body.matchAll(/^\s*"?([^"\s]+)"? "([^"]*)";$/gm)) {
    if (key === 'default') fallback = target!;
    else entries.set(key!, target!);
  }
  return {default: fallback, entries};
}

test('the map of ?path= holds the four forms of each of the 107 ids, and a default', () => {
  const map = mapOf('storybook');
  assert.equal(map.default, '/pastel/');
  assert.equal(map.entries.size, 107 * 4);
  for (const id of ids) {
    for (const key of [`/docs/${id}`, `/story/${id}`, `%2Fdocs%2F${id}`, `%2Fstory%2F${id}`]) {
      assert.equal(map.entries.get(key), redirectFor(id), key);
    }
  }
});

test('the map of iframe.html?id= holds the bare id of each of the 107 ids, and a default', () => {
  const map = mapOf('storybook_iframe');
  assert.equal(map.default, '/pastel/');
  assert.equal(map.entries.size, 107);
  for (const id of ids) assert.equal(map.entries.get(id), redirectFor(id), id);
  assert.equal(
    map.entries.get('components-dialog--form'),
    '/pastel/components/dialog/#example-form',
  );
});

test('the maps are not in the served tree', () => {
  assert.ok(!existsSync(dist + 'redirects.conf'));
});
