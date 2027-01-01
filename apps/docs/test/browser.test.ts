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

type Page = import('playwright').Page;

/** The example's island has run: Astro removes ssr from it */
async function live(page: Page, id: string) {
  const example = page.locator(`#example-${id}`);
  await example.scrollIntoViewIfNeeded();
  await page.waitForSelector(`#example-${id} astro-island:not([ssr])`);
  return example;
}

test('Dialog: the button opens it, Escape closes it, focus goes back to the button', async () => {
  const context = await browser.newContext({colorScheme: 'light'});
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/components/dialog/`);
  const example = await live(page, 'playground');
  const button = example.getByRole('button', {name: 'Open'});
  const dialog = example.locator('dialog');
  await button.click();
  await dialog.waitFor({state: 'visible'});
  assert.ok(await dialog.evaluate((element) => (element as HTMLDialogElement).open));
  assert.ok(await dialog.evaluate((element) => element.matches(':modal')));
  // The dialog is in the top layer: it is on top of Starlight's header
  const box = (await dialog.boundingBox())!;
  assert.ok(
    await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('dialog') !== null,
      [box.x + box.width / 2, box.y + box.height / 2],
    ),
  );
  await page.keyboard.press('Escape');
  await dialog.waitFor({state: 'hidden'});
  assert.ok(await button.evaluate((element) => element === document.activeElement));
  await context.close();
});

test('Toast: a tone button shows a toast', async () => {
  const context = await browser.newContext({colorScheme: 'light'});
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/components/toast/`);
  const example = await live(page, 'playground');
  await example.getByRole('button', {name: 'Success'}).click();
  const toast = page.locator('.pastel-toast', {hasText: 'Invitation sent.'});
  await toast.waitFor({state: 'visible'});
  // Its corner is over the right sidebar of Starlight: the eye and the pointer find the toast
  const box = (await toast.boundingBox())!;
  assert.ok(
    await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('.pastel-toast') !== null,
      [box.x + box.width / 2, box.y + box.height / 2],
    ),
    'the toast is on top of the page',
  );
  await toast.getByRole('button', {name: 'Dismiss'}).click();
  await toast.waitFor({state: 'detached'});
  await context.close();
});

test('Toast: over a dialog it shows above the dialog, and closes', async () => {
  const context = await browser.newContext({colorScheme: 'light'});
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/components/toast/`);
  const example = await live(page, 'playground');
  await example.getByRole('button', {name: 'Open a dialog'}).click();
  const dialog = example.locator('dialog');
  await dialog.waitFor({state: 'visible'});
  await dialog.getByRole('button', {name: 'Send a toast'}).click();
  const toast = page.locator('.pastel-toast', {hasText: 'Saved from the dialog.'});
  await toast.waitFor({state: 'visible'});
  // The toast is what the eye finds at its centre, not the dialog or the header behind it
  const box = (await toast.boundingBox())!;
  const top = await page.evaluate(
    ([x, y]) => {
      const found = document.elementFromPoint(x!, y!);
      return {inToast: found?.closest('.pastel-toast') !== null};
    },
    [box.x + box.width / 2, box.y + box.height / 2],
  );
  assert.ok(top.inToast, 'the toast is on top at its centre');
  // It can be clicked: the close button takes the click, not the dialog
  await toast.getByRole('button', {name: 'Dismiss'}).click();
  await toast.waitFor({state: 'detached'});
  // The dialog is still open
  assert.ok(await dialog.evaluate((element) => (element as HTMLDialogElement).open));
  await context.close();
});

test('Menu: it opens above the content and the header of Starlight', async () => {
  const context = await browser.newContext({
    colorScheme: 'light',
    viewport: {width: 1280, height: 200},
  });
  const page = await context.newPage();
  await page.goto(`${origin}/pastel/components/menu/`);
  const example = await live(page, 'playground');
  const button = example.getByRole('button', {name: 'Actions'});
  // The button near the bottom of a short window: the menu has no room below and opens above,
  // under the fixed header
  await button.evaluate((element) => {
    const {bottom} = element.getBoundingClientRect();
    window.scrollBy(0, bottom - (window.innerHeight - 10));
  });
  await button.click();
  const menu = example.locator('[role="menu"]');
  await menu.waitFor({state: 'visible'});
  assert.ok(await menu.evaluate((element) => element.matches(':popover-open')));
  const box = (await menu.boundingBox())!;
  const header = (await page.locator('header.header').boundingBox())!;
  const overlap =
    Math.min(box.y + box.height, header.y + header.height) - Math.max(box.y, header.y);
  // Whether it opens above or below, whatever it covers, it is what the eye finds
  const items = await page.evaluate(
    ([x, y, height]) => {
      const found: (string | undefined)[] = [];
      for (let at = y!; at < y! + height!; at += 10) {
        found.push(document.elementFromPoint(x!, at)?.closest('[role="menu"]') ? 'menu' : 'other');
      }
      return found;
    },
    [box.x + box.width / 2, box.y, box.height],
  );
  assert.ok(
    items.every((found) => found === 'menu'),
    `the menu is on top: ${items}`,
  );
  assert.ok(overlap > 0, `the test window makes the menu cross the header (${overlap}px)`);
  await page.keyboard.press('Escape');
  await menu.waitFor({state: 'hidden'});
  await context.close();
});
