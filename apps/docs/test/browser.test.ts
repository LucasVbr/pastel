import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:net';
import {after, before, test} from 'node:test';
import {chromium, type Browser} from 'playwright';
import {colors} from '../../../packages/tokens/src/tokens.ts';

let browser: Browser;
let preview: ReturnType<typeof spawn>;
let origin = '';

/** A port nobody uses right now */
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.on('error', reject);
    server.listen(0, () => {
      const {port} = server.address() as {port: number};
      server.close(() => resolve(port));
    });
  });
}

before(async () => {
  const port = await freePort();
  origin = `http://localhost:${port}`;
  // --ignore-lock: a preview left by someone else must not take the place of ours
  preview = spawn(
    'npx',
    ['astro', 'preview', '--port', String(port), '--host', 'localhost', '--ignore-lock'],
    {cwd: new URL('..', import.meta.url), stdio: 'ignore', detached: true},
  );
  for (let tries = 0; ; tries++) {
    try {
      if ((await fetch(`${origin}/pastel/`)).ok) break;
    } catch {
      if (tries > 100) throw new Error('astro preview did not start');
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  // The whole group: npx starts astro, which starts the server
  if (preview?.pid) process.kill(-preview.pid);
});

/** The colour as the browser computes it: rgb(r, g, b) */
const computed = (page: import('playwright').Page, color: string) =>
  page.evaluate((value) => {
    const probe = document.createElement('div');
    probe.style.color = value;
    document.body.append(probe);
    const result = getComputedStyle(probe).color;
    probe.remove();
    return result;
  }, color);

const background = (page: import('playwright').Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test('Starlight on Auto follows the system: dark colours, then Light on request', async () => {
  const context = await browser.newContext({colorScheme: 'dark'});
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/`);
  assert.equal(await background(page), await computed(page, colors.background.dark));

  await page.locator('starlight-theme-select select').first().selectOption('light');
  assert.equal(await background(page), await computed(page, colors.background.light));
  await context.close();
});

/** Pastel's CSS alone: the tokens, then every file of pastel-css */
function pastelCss() {
  const read = (path: string) =>
    readFileSync(new URL(`../../../packages/${path}`, import.meta.url), 'utf8');
  const index = read('css/src/index.css');
  const files = [...index.matchAll(/@import '\.\/([^']+)';/g)].map(([, file]) => file!);
  return [read('tokens/dist/pastel.css'), ...files.map((file) => read(`css/src/${file}`))].join(
    '\n',
  );
}

/** The computed values of these properties, for every element the selector finds */
const styles = (page: import('playwright').Page, selector: string, properties: string[]) =>
  page.$$eval(
    selector,
    (elements, properties) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return Object.fromEntries(properties.map((name) => [name, style.getPropertyValue(name)]));
      }),
    properties,
  );

// What Pastel's CSS sets on a button, except the font, which it inherits
const buttonProperties = [
  'display',
  'box-sizing',
  'min-height',
  'font-size',
  'font-weight',
  'line-height',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'border-top-width',
  'border-top-style',
  'border-top-color',
  'border-top-left-radius',
  'background-color',
  'color',
  'text-decoration-line',
  'cursor',
];

test('the Playground of Button is live, with the styles of Pastel alone', async () => {
  const context = await browser.newContext({colorScheme: 'light'});
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/components/button/`);
  const button = page.locator('#example-playground .live button');
  await button.scrollIntoViewIfNeeded();
  // Hydrated: Astro removes ssr from the island once the component runs
  await page.waitForSelector('#example-playground astro-island:not([ssr])');
  await button.focus();
  assert.ok(await button.evaluate((element) => element === document.activeElement));
  const inSite = await styles(page, '#example-playground .live button', buttonProperties);

  const blank = await context.newPage();
  await blank.setContent(
    '<!doctype html><html><body><button class="pastel-button" type="button">Save</button></body></html>',
  );
  await blank.addStyleTag({content: pastelCss()});
  assert.deepEqual(inSite, await styles(blank, 'button', buttonProperties));
  await context.close();
});

test('the Foundations tables keep their styles inside the content', async () => {
  const properties = [
    'border-collapse',
    'color',
    'padding-top',
    'padding-left',
    'border-bottom-width',
    'border-bottom-color',
    'text-align',
    'vertical-align',
    'font-size',
    'background-color',
  ];
  const selectors = ['table', 'th', 'td', 'td code'];
  const page = await (await browser.newContext({colorScheme: 'light'})).newPage();
  await page.goto(`${origin}/pastel/foundations/radii/`);
  const table = page.locator('.sl-markdown-content .not-content:has(> table.tokens)');
  assert.equal(await table.count(), 1);
  // The same markup and classes, outside the content of the page
  await table.evaluate((element) => {
    const outside = document.createElement('div');
    outside.id = 'outside';
    outside.append(element.cloneNode(true));
    document.body.append(outside);
  });
  for (const selector of selectors) {
    const inside = await styles(page, `.sl-markdown-content .not-content ${selector}`, properties);
    assert.ok(inside.length > 0, selector);
    assert.deepEqual(inside, await styles(page, `#outside ${selector}`, properties), selector);
  }
  await page.context().close();
});
