import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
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
