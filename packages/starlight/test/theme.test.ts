import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, globSync, readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, isAbsolute, join} from 'node:path';
import {before, describe, test} from 'node:test';
import {fileURLToPath} from 'node:url';
import pastel from '@lucasvbr/pastel-starlight';

const site = fileURLToPath(new URL('./site/', import.meta.url));
const source = (name: string) => readFileSync(new URL(`../src/${name}`, import.meta.url), 'utf8');
const page = (path: string) => readFileSync(join(site, 'dist', path, 'index.html'), 'utf8');

describe('the variables', () => {
  const theme = source('pastel.css');

  test('are the ones Starlight reads', () => {
    const starlight = fileURLToPath(new URL('.', import.meta.resolve('@astrojs/starlight/props')));
    const files = globSync('**/*.{css,astro}', {cwd: starlight}).map((file) =>
      readFileSync(join(starlight, file), 'utf8'),
    );
    const known = new Set(files.join('\n').match(/--sl-[\w-]+/g));
    const unknown = [...theme.matchAll(/(--sl-[\w-]+):/g)]
      .map(([, name]) => name)
      .filter((name) => !known.has(name));
    assert.deepEqual(unknown, []);
  });

  test('come from the tokens', () => {
    const tokens = readFileSync(
      createRequire(import.meta.url).resolve('@lucasvbr/pastel-tokens'),
      'utf8',
    );
    const used = ['pastel.css', 'Header.astro', 'LanguageSelect.astro', 'index.ts'].flatMap(
      (name) => source(name).match(/--pastel-[\w-]+/g) ?? [],
    );
    assert.deepEqual(
      [...new Set(used)].filter((name) => !tokens.includes(`${name}:`)),
      [],
    );
  });
});

test('the files of the theme are found from any site', () => {
  let files: string[] = [];
  const updateConfig = ({customCss, components}: {customCss: string[]; components: object}) => {
    files = [...customCss, ...Object.values(components)];
  };
  const setup = pastel({sidebar: false}).hooks['config:setup'] as (options: object) => void;
  setup({config: {}, updateConfig, addIntegration() {}});
  assert.ok(files.length > 0);
  // With pnpm or Bun, a site only sees the packages it asks for: a name would not be enough
  for (const file of files) assert.ok(isAbsolute(file) && existsSync(file), file);
});

describe('a site built with the theme', () => {
  before(() => {
    const astro = join(
      dirname(createRequire(import.meta.url).resolve('astro/package.json')),
      'bin/astro.mjs',
    );
    execFileSync(process.execPath, [astro, 'build', '--root', site], {
      env: {...process.env, ASTRO_TELEMETRY_DISABLED: '1'},
    });
  });

  test('has the links at the top, in the language of the page', () => {
    assert.match(page('guide'), /<a href="\/docs\/guide\/" aria-current="page"[^>]*>Guide<\/a>/);
    assert.match(page('fr'), /<a href="\/docs\/fr\/guide\/"[^>]*>Le guide<\/a>/);
    assert.doesNotMatch(page('fr'), /\/docs\/fr\/guide\/" aria-current/);
  });

  test('links to the same page in the other language', () => {
    assert.match(page('guide'), /href="\/docs\/fr\/guide\/?" lang="fr"/);
    assert.match(page('fr/guide'), /href="\/docs\/guide\/?" lang="en"/);
  });

  test('links to the home of the other language from the 404 page', () => {
    const notFound = readFileSync(join(site, 'dist/404.html'), 'utf8');
    assert.match(notFound, /href="\/docs\/fr\/" lang="fr"/);
  });

  test('loads the tokens, the theme, then the CSS of the site', () => {
    const css = globSync('dist/_astro/*.css', {cwd: site}).map((file) =>
      readFileSync(join(site, file), 'utf8'),
    );
    const sheet = css.find((text) => text.includes('--from-the-site'))!;
    const places = [
      '--pastel-accent:',
      '--sl-color-accent:var(--pastel-accent)',
      '--from-the-site',
    ].map((text) => sheet.lastIndexOf(text));
    assert.ok(!places.includes(-1), `missing: ${places}`);
    assert.deepEqual(
      places,
      places.toSorted((a, b) => a - b),
    );
  });

  test('puts the layer of Pastel after the layers of Starlight', () => {
    // Else Starlight's reset (`button {font: inherit}`) and content styles beat Pastel's components
    const css = globSync('dist/_astro/*.css', {cwd: site})
      .map((file) => readFileSync(join(site, file), 'utf8'))
      .find((text) => text.includes('--sl-color-accent:var(--pastel-accent)'))!;
    // The first layer named comes first: minified, `@layer starlight, pastel;` may be split
    const starlight = css.search(/@layer\s+starlight\b/);
    const pastel = css.search(/@layer\s+(?:[\w.]+\s*,\s*)*pastel\b/);
    assert.ok(starlight >= 0 && pastel >= 0, `missing: ${starlight}, ${pastel}`);
    assert.ok(starlight <= pastel, 'pastel is declared before starlight');
  });

  test('draws its diagrams', () => {
    assert.match(page('guide'), /data-language="mermaid"/);
    const scripts = globSync('dist/_astro/*.js', {cwd: site}).map((file) =>
      readFileSync(join(site, file), 'utf8'),
    );
    assert.ok(scripts.some((text) => /pre\[data-language=.{0,2}mermaid/.test(text)));
  });
});

describe('a site where each language has its prefix', () => {
  const root = fileURLToPath(new URL('./site-locales/', import.meta.url));
  const built = (path: string) => readFileSync(join(root, 'dist', path), 'utf8');
  before(() => {
    const astro = join(
      dirname(createRequire(import.meta.url).resolve('astro/package.json')),
      'bin/astro.mjs',
    );
    execFileSync(process.execPath, [astro, 'build', '--root', root], {
      env: {...process.env, ASTRO_TELEMETRY_DISABLED: '1'},
    });
  });

  test('links to the same page in the other language', () => {
    assert.match(built('en/guide/index.html'), /href="\/docs\/fr\/guide\/?" lang="fr"/);
    assert.match(built('fr/guide/index.html'), /href="\/docs\/en\/guide\/?" lang="en"/);
  });

  test('links to the home of the other language from the 404 page', () => {
    assert.match(built('404.html'), /href="\/docs\/fr\/" lang="fr"/);
  });
});
