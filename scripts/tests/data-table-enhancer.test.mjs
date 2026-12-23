import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../../', import.meta.url));
const browserCache = path.join(os.homedir(), '.cache/ms-playwright');
const cachedBrowsers = fs.existsSync(browserCache)
  ? fs.readdirSync(browserCache).filter((entry) => /^chromium-\d+$/.test(entry))
    .sort().reverse().map((entry) => path.join(browserCache, entry, 'chrome-linux64/chrome'))
  : [];
const browserPath = process.env.PLAYWRIGHT_CHROMIUM_PATH ||
  [chromium.executablePath(), ...cachedBrowsers].find((candidate) => fs.existsSync(candidate));
const source = fs.readFileSync(path.join(root, 'packages/usx/src/generated/data-table.mjs'), 'utf8')
  .replace("import { enhancementDisabled } from './enhancement.mjs';", '')
  .replace('export default dataTable;', 'window.usxDataTable = dataTable;');
const enhancer = 'function enhancementDisabled(element) { return !!element.closest?.(\'[usx-data-enhanced="true"]\'); }\n' + source;

const markup = [
  '<div class="usx-data-table-shell" data-usx-data-table data-searchable data-paginate data-page-size="2" data-current-page="1" data-total-count="4" data-initial-sort-key="name" data-initial-sort-direction="desc" data-selected-keys=\'["a"]\' data-search-query="" data-search-debounce="50" data-item-singular="state" data-item-plural="states">',
  '<div class="usx-data-table__toolbar"><input class="usa-input usx-input" value=""></div>',
  '<table class="usx-data-table"><caption>States</caption><thead><tr><th><input type="checkbox" aria-label="Select all rows on this page"></th><th data-usx-sortable data-column-key="name">Name</th></tr></thead>',
  '<tbody><tr class="usx-data-table__row usx-data-table__row--selected" data-row-key="a" data-selected="true"><td class="usx-data-table__cell--selection"><input type="checkbox" value="a" checked></td><td data-column-key="name">Alaska</td></tr>',
  '<tr class="usx-data-table__row" data-row-key="b" data-selected="false"><td class="usx-data-table__cell--selection"><input type="checkbox" value="b"></td><td data-column-key="name">Arizona</td></tr></tbody></table>',
  '<p class="usx-data-table__empty" role="status" hidden>No matching rows.</p>',
  '<div class="usx-pagination"><p class="usx-pagination__summary">Showing 1–2 of 4 states</p><div class="usx-pagination__step-options"><select><option value="2">2</option><option value="3">3</option></select></div><nav class="usx-pagination__nav"><ul class="usa-pagination__list"><li class="usa-pagination__page-no"><a data-usx-pagination-page="1">1</a></li><li class="usa-pagination__page-no"><a data-usx-pagination-page="2">2</a></li><li><a class="usa-pagination__previous-page" data-usx-pagination-page="0"></a></li><li><a class="usa-pagination__next-page" data-usx-pagination-page="2"></a></li></ul></nav></div>',
  '</div>',
].join('');

test('DataTable enhancer reconciles host markup and fully tears down', { skip: !browserPath }, async () => {
  const browser = await chromium.launch({ executablePath: browserPath, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(markup);
    await page.addScriptTag({ content: enhancer });
    const initial = await page.evaluate(() => {
      const shell = document.querySelector('[data-usx-data-table]');
      window.usxDataTable.init(shell);
      window.events = [];
      shell.addEventListener('usx:data-table:select', (event) => window.events.push(event.detail));
      shell.addEventListener('usx:data-table:search', (event) => window.events.push({ search: event.detail.query }));
      return {
        order: [...shell.querySelectorAll('tbody .usx-data-table__row')].map((row) => row.dataset.rowKey),
        sort: shell.querySelector('th[data-column-key="name"]').getAttribute('aria-sort'),
      };
    });
    assert.deepEqual(initial, { order: ['a', 'b'], sort: 'descending' });

    await page.locator('.usx-data-table__sort-button').click();
    assert.deepEqual(await page.locator('tbody .usx-data-table__row').evaluateAll((rows) => rows.map((row) => row.dataset.rowKey)), ['a', 'b']);
    assert.equal(await page.locator('th[data-column-key="name"]').getAttribute('aria-sort'), null);

    await page.evaluate(() => {
      const shell = document.querySelector('[data-usx-data-table]');
      window.usxDataTable.off(shell);
      window.usxDataTable.off(shell);
    });
    assert.equal(await page.locator('.usx-data-table__sort-button').count(), 0);
    assert.equal(await page.locator('[data-sort-active]').count(), 0);
    assert.equal(await page.locator('.usa-sr-only[aria-live]').count(), 0);
    assert.equal(await page.locator('[data-usx-data-table]').getAttribute('data-enhanced'), null);

    await page.evaluate(() => {
      const shell = document.querySelector('[data-usx-data-table]');
      window.usxDataTable.init(shell);
      window.usxDataTable.init(shell);
    });
    assert.equal(await page.locator('.usx-data-table__sort-button').count(), 1);
    assert.equal(await page.locator('.usa-sr-only[aria-live]').count(), 1);

    await page.locator('tbody input[value="b"]').check();
    assert.deepEqual((await page.evaluate(() => window.events.at(-1))).selectedKeys, ['a', 'b']);
    await page.evaluate(() => {
      const shell = document.querySelector('[data-usx-data-table]');
      shell.dataset.selectedKeys = '[]';
      shell.querySelectorAll('tbody .usx-data-table__row').forEach((row) => { row.dataset.selected = 'false'; });
    });
    await page.waitForFunction(() => !document.querySelector('tbody input:checked'));
    assert.equal(await page.locator('thead input').evaluate((input) => input.checked || input.indeterminate), false);

    await page.locator('tbody input[value="a"]').check();
    await page.evaluate(() => {
      const shell = document.querySelector('[data-usx-data-table]');
      shell.dataset.selectedKeys = '["a"]';
      shell.dataset.currentPage = '2';
      shell.dataset.totalCount = '6';
      shell.dataset.initialSortKey = 'name';
      shell.dataset.initialSortDirection = 'desc';
      shell.querySelector('tbody').innerHTML = '<tr class="usx-data-table__row" data-row-key="c" data-selected="false"><td class="usx-data-table__cell--selection"><input type="checkbox" value="c"></td><td data-column-key="name">Hawaii</td></tr><tr class="usx-data-table__row" data-row-key="d" data-selected="false"><td class="usx-data-table__cell--selection"><input type="checkbox" value="d"></td><td data-column-key="name">Utah</td></tr>';
    });
    await page.waitForFunction(() => document.querySelector('.usx-pagination__summary').textContent.includes('3–4 of 6 states'));
    assert.deepEqual(await page.locator('tbody .usx-data-table__row').evaluateAll((rows) => rows.map((row) => row.dataset.rowKey)), ['c', 'd']);
    assert.equal(await page.locator('th[data-column-key="name"]').getAttribute('aria-sort'), 'descending');
    await page.locator('tbody input[value="c"]').check();
    assert.deepEqual((await page.evaluate(() => window.events.at(-1))).selectedKeys, ['a', 'c']);

    await page.locator('.usx-data-table__toolbar input').focus();
    await page.locator('.usx-data-table__toolbar input').fill('Alaska');
    await page.waitForTimeout(20);
    assert.equal(await page.evaluate(() => window.events.filter((event) => 'search' in event).length), 0);
    await page.waitForFunction(() => window.events.filter((event) => 'search' in event).length === 1);
    await page.locator('.usx-data-table__toolbar input').press('Enter');
    assert.equal(await page.evaluate(() => window.events.filter((event) => 'search' in event).length), 2);
    await page.evaluate(() => { document.querySelector('[data-usx-data-table]').dataset.searchQuery = 'Reset'; });
    await page.waitForFunction(() => document.querySelector('.usx-data-table__toolbar input').value === 'Reset');
    assert.equal(await page.locator('.usx-data-table__toolbar input').evaluate((input) => input === document.activeElement), true);
    await page.evaluate(() => { document.querySelector('[data-usx-data-table]').dataset.searchQuery = ''; });
    await page.waitForFunction(() => document.querySelector('.usx-data-table__toolbar input').value === '');
    assert.equal(await page.locator('.usx-data-table__toolbar input').evaluate((input) => input === document.activeElement), true);
    await page.locator('.usx-data-table__toolbar input').fill('Utah');
    assert.equal(await page.locator('.usx-data-table__toolbar input').inputValue(), 'Utah');
    await page.evaluate(() => {
      const input = document.querySelector('.usx-data-table__toolbar input');
      input.setSelectionRange(2, 2);
      document.querySelector('.usx-data-table__toolbar').innerHTML = '<input class="usa-input usx-input" value="">';
    });
    await page.waitForFunction(() => document.activeElement === document.querySelector('.usx-data-table__toolbar input'));
    assert.deepEqual(await page.locator('.usx-data-table__toolbar input').evaluate((input) =>
      [input.value, input.selectionStart, input.selectionEnd]), ['Utah', 2, 2]);
  } finally {
    await browser.close();
  }
});

test('DataTable observe opt-out leaves host updates for explicit init', { skip: !browserPath }, async () => {
  const browser = await chromium.launch({ executablePath: browserPath, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(markup.replace(' data-searchable', ' data-observe="false" data-searchable'));
    await page.addScriptTag({ content: enhancer });
    await page.evaluate(() => window.usxDataTable.init(document.body));
    await page.evaluate(() => { document.querySelector('[data-usx-data-table]').dataset.currentPage = '2'; });
    await page.waitForTimeout(25);
    assert.match(await page.locator('.usx-pagination__summary').textContent(), /Showing 1–2/);
    await page.evaluate(() => {
      window.usxDataTable.off(document.body);
      window.usxDataTable.init(document.body);
    });
    assert.match(await page.locator('.usx-pagination__summary').textContent(), /Showing 3–4/);
  } finally {
    await browser.close();
  }
});

test('DataTable client sort restores source order on off', { skip: !browserPath }, async () => {
  const browser = await chromium.launch({ executablePath: browserPath, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setContent(markup.replace(' data-total-count="4"', ''));
    await page.addScriptTag({ content: enhancer });
    const order = () => page.locator('tbody .usx-data-table__row').evaluateAll((rows) => rows.map((row) => row.dataset.rowKey));
    await page.evaluate(() => window.usxDataTable.init(document.body));
    assert.deepEqual(await order(), ['b', 'a']);
    await page.locator('.usx-data-table__toolbar input').fill('missing');
    assert.equal(await page.locator('.usx-data-table__empty').isVisible(), true);
    await page.locator('.usx-data-table__toolbar input').fill('');
    assert.equal(await page.locator('.usx-data-table__empty').isVisible(), false);
    await page.evaluate(() => window.usxDataTable.off(document.body));
    assert.deepEqual(await order(), ['a', 'b']);
    assert.equal(await page.locator('th[data-column-key="name"]').getAttribute('aria-sort'), null);
  } finally {
    await browser.close();
  }
});

test('Pagination and DataTable emit one cancelable request and preserve native links', { skip: !browserPath }, async () => {
  const browser = await chromium.launch({ executablePath: browserPath, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    const table = markup
      .replace(' data-total-count="4"', '')
      .replace('data-page-size="2"', 'data-page-size="1"')
      .replace('<select><option', '<select><option value="1">1</option><option')
      .replace('class="usx-pagination"', 'class="usx-pagination usx-data-table__pagination"')
      .replace('class="usa-pagination__next-page" data-usx-pagination-page="2"></a>', 'class="usa-pagination__next-page" data-usx-pagination-page="2">Next</a>');
    await page.route('http://usx.test/*', (route) => {
      const pathName = new URL(route.request().url()).pathname;
      if (pathName === '/') return route.fulfill({ contentType: 'text/html', body: `<main>${table}
        <div class="usx-pagination">
          <nav class="usx-pagination__nav" data-usx-pagination-page-size="2">
            <a href="#page-2" data-usx-pagination-page="2">Open page 2</a>
            <a href="#" data-usx-pagination-page="3">Request page 3</a>
          </nav>
        </div>
      </main>` });
      if (!['/pagination.mjs', '/data-table.mjs', '/enhancement.mjs'].includes(pathName)) return route.abort();
      return route.fulfill({
        contentType: 'text/javascript',
        body: fs.readFileSync(path.join(root, 'packages/usx/src/generated', pathName), 'utf8'),
      });
    });
    await page.goto('http://usx.test/');
    await page.evaluate(async () => {
      const { default: pagination } = await import('/pagination.mjs');
      const { default: dataTable } = await import('/data-table.mjs');
      window.pagination = pagination;
      dataTable.init();
      pagination.on();
      pagination.init(document.querySelector('main'));
      window.requests = [];
      document.querySelector('main').addEventListener('usx:pagination:page-change', (event) => {
        window.requests.push([event.detail, event.cancelable]);
        if (window.cancelRequest) event.preventDefault();
      });
    });

    await page.getByText('Open page 2').click();
    assert.equal(new URL(page.url()).hash, '#page-2');
    await page.getByText('Request page 3').click();
    assert.equal(new URL(page.url()).hash, '#page-2');
    await page.evaluate(() => { window.cancelRequest = true; });
    await page.locator('.usx-data-table__pagination .usa-pagination__next-page').click();
    const current = page.locator('.usx-data-table__pagination [aria-current="page"]');
    assert.equal(await current.textContent(), '1');
    await page.evaluate(() => { window.cancelRequest = false; });
    await page.locator('.usx-data-table__pagination .usa-pagination__next-page').click();
    assert.equal(await current.textContent(), '2');
    assert.deepEqual(await page.evaluate(() => window.requests), [
      [{ page: 2, pageSize: 2 }, true],
      [{ page: 3, pageSize: 2 }, true],
      [{ page: 2, pageSize: 1 }, true],
      [{ page: 2, pageSize: 1 }, true],
    ]);
    await page.evaluate(() => {
      window.pagination.off();
      window.pagination.off(document.querySelector('main'));
    });
    await page.getByText('Request page 3').click();
    assert.equal(await page.evaluate(() => window.requests.length), 4);
  } finally {
    await browser.close();
  }
});
