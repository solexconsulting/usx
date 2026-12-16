import assert from 'node:assert/strict';
import { catalogExamples } from '../../../usx-stories/src/visualizations/catalogExamples.js';
import {
  metricExamples,
  metricLayouts,
} from '../../../usx-stories/src/visualizations/catalog/metrics/examples.js';

export async function testCatalog(browserTest) {
  await browserTest('mounted charts pass a document accessibility scan', async ({ page }) => {
    for (const host of ['#bar', '#line', '#grouped']) {
      await page.locator(host + ' summary').press('Enter');
    }

    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'],
        })
      ).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))
    );
    assert.deepEqual(violations, []);
  });

  await browserTest(
    'every catalog example renders and has a keyboard explorer and data table',
    async ({ page }) => {
      await page.emulateMedia({ forcedColors: 'none', colorScheme: 'light' });
      await page.setViewportSize({ width: 950, height: 780 });
      const host = page.locator('#catalog');
      await host.evaluate((node) => (node.dataset.usxTheme = 'default'));
      for (const [key, example] of Object.entries(catalogExamples)) {
        await page.evaluate((name) => window.fixture.showCatalogExample(name), key);
        const chart = host.getByRole('figure', { name: example.title });
        assert.equal(await chart.count(), 1, key);
        assert.ok(await chart.evaluate((figure) => figure.parentElement.id === 'catalog'), key);
        assert.equal(await host.locator('.usa-card, .usa-card__container').count(), 0, key);
        if (key !== 'kpi') assert.ok(await chart.locator('.usx-viz__plot svg').count(), key);
        if (key === 'waffle') assert.equal(await chart.locator('rect[data-viz-row]').count(), 100);
        if (key === 'choropleth' || key === 'regionalComparison') {
          assert.equal(await chart.locator('path.usx-viz__shade').count(), 4);
          assert.equal(await chart.getByRole('group', { name: 'Map navigation' }).count(), 0);
        }
        if (key === 'usStates' || key === 'worldCountries') {
          const paths = chart.locator('path.usx-viz__shade[d^="M"]');
          assert.equal(await paths.count(), key === 'usStates' ? 51 : 177, key);
        }
        if (key === 'calendar')
          assert.equal(await chart.locator('rect.usx-viz__shade').count(), 56);
        if (key === 'annualCalendar') {
          assert.equal(await chart.locator('rect.usx-viz__shade').count(), 365);
          assert.equal(await chart.locator('rect.usx-viz__shade--missing').count(), 7);
        }
        const navigator = chart.getByRole('group', { name: 'Explore chart' });
        const first = navigator.getByRole('combobox').first();
        const status = chart.locator('.usx-viz__reading');
        const before = await status.textContent();
        assert.ok(before, key);
        await first.press('End');
        assert.notEqual(await status.textContent(), before, key);
        assert.equal(await status.getAttribute('aria-atomic'), 'true', key);
        if (key === 'annualCalendar') {
          assert.match(await status.textContent(), /Service requests 0$/);
          assert.ok(await chart.locator('.usx-viz__plot').evaluate((plot) => plot.scrollLeft > 0));
        }
        if (key === 'usStates' || key === 'worldCountries') {
          assert.equal(await chart.locator('path[data-viz-selected]').count(), 1, key);
        }
        await chart.locator('summary').press('Enter');
        const table = chart.getByRole('table');
        assert.ok(await table.getByRole('rowheader').count(), key);
        assert.ok(await table.getByRole('columnheader').count(), key);
        if (key === 'usStates' || key === 'worldCountries') {
          const [zero, missing] =
            key === 'usStates' ? ['District of Columbia', 'Alaska'] : ['New Zealand', 'Antarctica'];
          assert.equal(await table.getByRole('rowheader').count(), key === 'usStates' ? 51 : 177);
          assert.equal(
            await table.getByRole('row').filter({ hasText: zero }).getByRole('cell').textContent(),
            '0'
          );
          assert.equal(
            await table
              .getByRole('row')
              .filter({ hasText: missing })
              .getByRole('cell')
              .textContent(),
            'Not available'
          );
        }
        assert.doesNotMatch(
          await chart.locator('.usx-viz__plot').innerHTML(),
          /(?:NaN|Infinity)(?![a-z])/,
          key + ' SVG geometry'
        );
        const violations = await chart.evaluate(async (node) =>
          (
            await window.axe.run(node, {
              runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            })
          ).violations.map(({ id, nodes }) => ({
            id,
            targets: nodes.map(({ target }) => target),
          }))
        );
        assert.deepEqual(violations, [], key);
      }
    }
  );

  await browserTest(
    'metric stories present compact readings and keep historical data available by keyboard',
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 780 });
      const host = page.locator('#catalog');
      await host.evaluate((node) => (node.dataset.usxTheme = 'nasa'));

      for (const [key, example] of Object.entries(metricExamples)) {
        const layout = metricLayouts[key];
        const editedValue = key === 'kpi' ? 912 : undefined;
        await page.evaluate(
          ({ key, layout, editedValue }) => {
            const { catalogOptions, showCatalogExample } = window.fixture;
            const chart = showCatalogExample(key, layout);
            if (editedValue !== undefined)
              chart.update({ ...catalogOptions(key), value: editedValue });
          },
          { key, layout, editedValue }
        );

        const chart = host.getByRole('figure', { name: example.title });
        const accessibilityTree = await chart.ariaSnapshot();
        assert.ok(accessibilityTree.includes(example.summary), key);
        if (editedValue !== undefined) {
          assert.ok(accessibilityTree.includes(String(editedValue)), key);
        }
        assert.equal(await host.locator('.usa-card, .usa-card__container').count(), 0, key);
        assert.equal(await chart.getByRole('group', { name: 'Explore chart' }).count(), 0, key);
        assert.equal(await chart.locator('[data-viz-selected], .usx-viz__preview').count(), 0, key);
        assert.equal(await chart.locator('.usx-viz__plot--selectable').count(), 0, key);
        assert.ok(await chart.evaluate((node) => node.scrollWidth <= node.clientWidth + 1), key);

        if (key === 'rollingTarget') {
          const targetLine = chart.locator('line.usx-viz__metric-target');
          assert.equal(await targetLine.getAttribute('stroke-dasharray'), '4 4');
          const targetY = Number(await targetLine.getAttribute('y1'));
          const readings = await chart
            .locator('circle[data-viz-row]')
            .evaluateAll((points) => points.map((point) => Number(point.getAttribute('cy'))));
          assert.ok(readings.some((position) => position < targetY));
          assert.ok(readings.some((position) => position > targetY));
        }

        const disclosure = chart.locator('summary');
        assert.equal(await disclosure.count(), layout.dataDisclosure ? 1 : 0, key);
        if (example.history) {
          await disclosure.press('Enter');
          const table = chart.getByRole('table');
          const readingCount = example.target === undefined ? 1 : 2;
          assert.equal(
            await table.getByRole('rowheader').count(),
            example.history.length + readingCount,
            key
          );
          assert.equal(
            await table.getByRole('cell', { name: 'Not available', exact: true }).count(),
            example.history.filter(({ value }) => value === null).length,
            key
          );
        }

        const violations = await chart.evaluate(async (node) =>
          (
            await window.axe.run(node, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })
          ).violations.map(({ id }) => id)
        );
        assert.deepEqual(violations, [], key);
      }
    }
  );
}
