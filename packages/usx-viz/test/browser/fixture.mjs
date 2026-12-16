import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

export const browserPath =
  process.env.PLAYWRIGHT_CHROMIUM_PATH ||
  [
    chromium.executablePath(),
    ...globSync(join(homedir(), '.cache/ms-playwright/chromium-*/chrome-linux64/chrome'))
      .sort()
      .reverse(),
  ].find(existsSync);

export async function mapScale(geometry) {
  const transform = await geometry.getAttribute('transform');
  return Number(transform?.match(/scale\(([^)]+)\)$/)?.[1]);
}

export async function startBrowserTests(context) {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const sprite = readFileSync(new URL(import.meta.resolve('@uswds/uswds/img/sprite.svg')));
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    plugins: [
      {
        name: 'uswds-sprite',
        configureServer(server) {
          server.middlewares.use('/assets/img/sprite.svg', (_request, response) => {
            response.setHeader('Content-Type', 'image/svg+xml');
            response.end(sprite);
          });
        },
      },
    ],
    server: { host: '127.0.0.1', port: 0, hmr: false },
  });
  context.after(() => server.close());

  await server.listen();
  const { port } = server.httpServer.address();
  const fixtureUrl = 'http://127.0.0.1:' + port + '/test/fixture.html';
  const browser = await chromium.launch({ executablePath: browserPath });
  context.after(() => browser.close());

  return (name, run, options) =>
    context.test(name, async (scenario) => {
      const page = await browser.newPage({ viewport: { width: 950, height: 780 }, ...options });
      scenario.after(() => page.close());

      const pageErrors = [];
      page.setDefaultTimeout(5000);
      page.on('pageerror', (error) => pageErrors.push(error.message));

      await page.goto(fixtureUrl);
      await page.waitForFunction(() => window.fixture);
      await page.addScriptTag({ content: axe.source });
      await run({ page });

      assert.deepEqual(pageErrors, []);
    });
}
