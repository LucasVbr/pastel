/**
 * The entry point imports the Pastel stylesheets for their side effect.
 * Those packages ship no types, so TypeScript 6+ consumers without
 * `skipLibCheck` would fail on these imports: drop them from the types.
 */
import {readFile, writeFile} from 'node:fs/promises';

export function withoutStyleImports(dts: string): string {
  return dts.replace(/^import '@lucasvbr\/pastel-(?:tokens|css)';\n/gm, '');
}

if (import.meta.main) {
  const file = new URL('../dist/types/index.d.ts', import.meta.url);
  await writeFile(file, withoutStyleImports(await readFile(file, 'utf8')));
}
