import {readdir, readFile} from 'node:fs/promises';

const src = new URL('../src/', import.meta.url);

export type Source = {name: string; css: string};

/** Every `src/*.css` file. */
export async function sources(): Promise<Source[]> {
  const names = (await readdir(src)).filter((name) => name.endsWith('.css')).sort();
  return Promise.all(
    names.map(async (name) => ({name, css: await readFile(new URL(name, src), 'utf8')})),
  );
}

/** Every `src/*.css` file except `index.css`. */
export async function components(): Promise<Source[]> {
  return (await sources()).filter(({name}) => name !== 'index.css');
}
