import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {components} from './helpers.ts';

const root = new URL('../', import.meta.url);

test('every component can be imported alone', async () => {
  const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
  const target: string = pkg.exports['./*.css'];
  const list = await components();
  assert.ok(list.length > 0);
  for (const {name} of list) {
    const file = target.replace('*', name.replace(/\.css$/, ''));
    await access(new URL(file, root));
  }
});
