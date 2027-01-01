// Checks the built site, after `astro build`: every link leads to a file and
// an id, and no page loads anything from another origin.
import {existsSync, readFileSync, readdirSync} from 'node:fs';

const dist = new URL('./dist/', import.meta.url).pathname;
const base = '/pastel/';
const problems: string[] = [];

const pages = readdirSync(dist, {recursive: true, encoding: 'utf8'}).filter((file) =>
  file.endsWith('.html'),
);
const read = (file: string) => readFileSync(dist + file, 'utf8');
const ids = (html: string) =>
  new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => decodeURIComponent(id!)));

/** The file that an address of the site serves */
const fileOf = (path: string) =>
  dist + path.slice(base.length) + (path.endsWith('/') ? 'index.html' : '');

for (const page of pages) {
  const html = read(page);
  for (const [, found] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(?:[a-z]+:|\/\/)/.test(found!)) continue;
    const url = /^[/#]/.test(found!)
      ? found!
      : new URL(found!, `https://site${base}${page}`).pathname;
    const [path, anchor] = url.split('#');
    if (path && !path.startsWith(base)) {
      problems.push(`${page}: ${url} is outside ${base}`);
      continue;
    }
    const file = path ? fileOf(path) : dist + page;
    if (!existsSync(file)) problems.push(`${page}: ${url} leads to no file`);
    else if (
      anchor &&
      file.endsWith('.html') &&
      !ids(readFileSync(file, 'utf8')).has(decodeURIComponent(anchor))
    )
      problems.push(`${page}: ${url} leads to no id`);
  }
  // Scripts, styles, images and frames from another origin
  for (const [tag] of html.matchAll(
    /<(?:script|link|img|iframe|source)\b[^>]*\s(?:src|href)="https?:[^"]*"[^>]*>/g,
  )) {
    if (/<link\b/.test(tag) && !/rel="(?:stylesheet|preload|modulepreload|icon)"/.test(tag))
      continue;
    problems.push(`${page}: loads ${tag}`);
  }
}

if (!existsSync(dist + 'index.html')) problems.push('index.html is missing');

if (problems.length > 0) {
  console.error(`The built site has problems:\n${[...new Set(problems)].join('\n')}`);
  process.exit(1);
}
console.log(`${pages.length} pages, no broken link, nothing from another origin`);
