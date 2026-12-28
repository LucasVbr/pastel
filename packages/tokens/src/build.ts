import {mkdir, rm, writeFile} from 'node:fs/promises';
import {pastelCss, tailwindCss} from './css.ts';

const dist = new URL('../dist/', import.meta.url);

await rm(dist, {recursive: true, force: true});
await mkdir(dist);
await writeFile(new URL('pastel.css', dist), pastelCss());
await writeFile(new URL('tailwind.css', dist), tailwindCss());
