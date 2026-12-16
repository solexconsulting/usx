import assert from 'node:assert/strict';

export async function testDataAndLifecycle(browserTest) {
  await browserTest(
    'bar charts expose categories, missing values, and signed values',
    async ({ page }) => {
      const details = page.locator('#bar details');
      const disclosure = details.locator('summary');
      assert.equal(await details.evaluate((node) => node.open), false);
      await page.keyboard.press('Tab');
      const channel = page.locator('#bar').getByRole('combobox', { name: 'Application channel' });
      assert.equal(await channel.evaluate((node) => node === document.activeElement), true);
      await page.keyboard.press('End');
      assert.equal(
        await page.locator('#bar').getByRole('status').textContent(),
        'Mail. Applications Not available'
      );
      assert.equal(
        await page.locator('#bar [data-viz-selected]').getAttribute('data-viz-row'),
        '3'
      );
      for (let step = 0; step < 3; step++) await page.keyboard.press('Tab');
      assert.equal(await disclosure.evaluate((node) => node === document.activeElement), true);
      await page.keyboard.press('Enter');
      assert.equal(await details.evaluate((node) => node.open), true);
      const dataTable = page.getByRole('table', { name: 'Applications by channel data' });
      assert.deepEqual(await dataTable.getByRole('columnheader').allTextContents(), [
        'Application channel',
        'Applications',
      ]);
      assert.deepEqual(await dataTable.getByRole('cell').allTextContents(), [
        '16',
        '-3',
        '0',
        'Not available',
      ]);
      assert.equal(await page.locator('#bar rect.usx-viz__mark').count(), 2);
      const bars = await page
        .locator('#bar rect.usx-viz__mark')
        .evaluateAll((nodes) =>
          nodes.map((node) => [+node.getAttribute('x'), +node.getAttribute('width')])
        );
      assert.ok(Math.abs(bars[0][0] - bars[1][0] - bars[1][1]) < 0.0001);
      assert.equal(await page.getByRole('img').count(), 0);
    }
  );

  await browserTest(
    'line charts preserve gaps and announce the selected value',
    async ({ page }) => {
      const lineDisclosure = page.locator('#line summary');
      await lineDisclosure.click();
      const lineData = page.getByRole('table', { name: 'Wait times by office data (Minutes)' });
      assert.deepEqual(await lineData.getByRole('rowheader').allTextContents(), [
        'Jan 1, 2026',
        'Feb 1, 2026',
        'Mar 1, 2026',
      ]);
      const south = page.locator(
        '#line .usx-viz__line-chart .usx-viz__series--2 path.usx-viz__line'
      );
      assert.equal((await south.getAttribute('d')).match(/M/g).length, 2);
      assert.equal(await page.locator('#line .usx-viz__legend-swatch').count(), 6);

      const lineHost = page.locator('#line');
      await lineHost.getByRole('combobox', { name: 'Series' }).press('ArrowDown');
      await lineHost.getByRole('button', { name: 'Next month' }).press('Enter');
      assert.equal(
        await lineHost.getByRole('status').textContent(),
        'Feb 1, 2026. South. Minutes Not available'
      );
      assert.equal(await lineHost.locator('[data-viz-selected]').count(), 0);
      await lineHost.getByRole('button', { name: 'Next month' }).press('Space');
      assert.equal(await lineHost.locator('[data-viz-selected]').getAttribute('data-viz-row'), '2');
      assert.equal(
        await lineHost.getByRole('button', { name: 'Next month' }).getAttribute('aria-disabled'),
        'true'
      );
      await lineHost.getByRole('button', { name: 'Next month' }).press('Enter');
      assert.equal(
        await lineHost.getByRole('status').textContent(),
        'Mar 1, 2026. South. Minutes 9'
      );
    }
  );

  await browserTest(
    'grouped bars preserve selection and focus through reflow and updates',
    async ({ page }) => {
      const grouped = page.getByRole('figure', { name: 'Monthly permit applications by district' });
      const groupedMonth = grouped.getByRole('combobox', { name: 'Month' });
      const groupedSeries = grouped.getByRole('combobox', { name: 'Series' });
      assert.equal(await grouped.locator('.usx-viz__grouped-chart .usx-viz__column').count(), 35);
      assert.equal(await groupedMonth.locator('option').count(), 12);
      assert.deepEqual(await groupedSeries.locator('option').allTextContents(), [
        'North',
        'South',
        'East',
      ]);
      const explorerSnapshot = await grouped
        .getByRole('group', { name: 'Explore chart' })
        .ariaSnapshot();
      assert.match(explorerSnapshot, /combobox "Month"[\s\S]*January 2026/);
      assert.match(explorerSnapshot, /combobox "Series"[\s\S]*North/);
      await groupedMonth.press('ArrowDown');
      await groupedSeries.press('End');
      assert.equal(await grouped.getByRole('status').getAttribute('aria-atomic'), 'true');
      assert.equal(
        await grouped.getByRole('status').textContent(),
        'February 2026. East. Applications Not available'
      );
      const februaryGuide = await grouped.locator('.usx-viz__group-guide').getAttribute('x');
      await grouped.getByRole('button', { name: 'Next month' }).press('Enter');
      assert.notEqual(
        await grouped.locator('.usx-viz__group-guide').getAttribute('x'),
        februaryGuide
      );
      assert.equal(
        await grouped.locator('[data-viz-selected]').getAttribute('data-viz-series'),
        '2'
      );
      assert.equal(
        await grouped.getByRole('status').textContent(),
        'March 2026. East. Applications 6'
      );

      await grouped.locator('summary').press('Enter');
      const groupedTable = grouped.getByRole('table');
      assert.deepEqual(await groupedTable.getByRole('columnheader').allTextContents(), [
        'Month',
        'North',
        'South',
        'East',
      ]);
      assert.equal(await groupedTable.getByRole('rowheader').count(), 12);
      assert.equal(
        await groupedTable.getByRole('row', { name: 'February 2026 23 1 Not available' }).count(),
        1
      );

      const previousWidth = await page.locator('.usx-viz__line-chart').getAttribute('width');
      await page.setViewportSize({ width: 320, height: 720 });
      await page.waitForFunction(
        (oldWidth) =>
          document.querySelector('.usx-viz__line-chart').getAttribute('width') !== oldWidth,
        previousWidth
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        true
      );
      await groupedMonth.press('End');
      const groupedPlot = grouped.locator('.usx-viz__plot');
      assert.ok(await groupedPlot.evaluate((plot) => plot.scrollLeft > 0));
      assert.equal(
        await grouped.getByRole('status').textContent(),
        'December 2026. East. Applications 15'
      );
      await page.evaluate(() => {
        const { grouped: chart, groupedOptions } = window.fixture;
        chart.update({ ...groupedOptions, series: [...groupedOptions.series].reverse() });
      });
      assert.equal(
        await groupedMonth.evaluate((select) => select === document.activeElement),
        true
      );
      assert.equal(
        await grouped.locator('[data-viz-selected]').getAttribute('data-viz-series'),
        '0'
      );
      assert.equal(
        await grouped.getByRole('status').textContent(),
        'December 2026. East. Applications 15'
      );
    }
  );

  await browserTest('extreme numeric values produce finite plot geometry', async ({ page }) => {
    const extremeGeometry = await page.evaluate(() => {
      const { bar: bars, line: lines, barHost, lineHost, barOptions, lineOptions } = window.fixture;
      const limit = Number.MAX_VALUE;
      bars.update({
        ...barOptions,
        data: [
          { category: 'Low', value: -limit },
          { category: 'High', value: limit },
        ],
      });
      lines.update({
        ...lineOptions,
        data: [
          { date: '2026-01-01', values: { 0: -limit } },
          { date: '2026-02-01', values: { 0: limit } },
        ],
      });
      return {
        widths: [...barHost.querySelectorAll('rect')].map((rect) => +rect.getAttribute('width')),
        path: lineHost.querySelector('.usx-viz__series--1 path.usx-viz__line').getAttribute('d'),
        axis: lineHost.querySelector('.usx-viz__axis').textContent,
      };
    });
    assert.deepEqual(extremeGeometry.widths, [50, 50]);
    assert.ok(extremeGeometry.path && !/NaN|Infinity/.test(extremeGeometry.path));
    assert.match(extremeGeometry.axis, /E[0-9]+/);
  });

  await browserTest(
    'empty and invalid updates preserve focus and allow remounting',
    async ({ page }) => {
      const details = page.locator('#bar details');
      const disclosure = details.locator('summary');
      const channel = page.locator('#bar').getByRole('combobox', { name: 'Application channel' });
      const dataTable = page.getByRole('table', { name: 'Applications by channel data' });

      await disclosure.press('Enter');

      await channel.focus();
      await page.evaluate(() => {
        const { bar: chart, barOptions } = window.fixture;
        chart.update({ ...barOptions, summary: 'No applications were received.', data: [] });
      });
      assert.equal(await disclosure.evaluate((node) => node === document.activeElement), true);
      assert.equal(await details.evaluate((node) => node.open), true);
      assert.equal(await dataTable.getByRole('cell').textContent(), 'No data to display.');
      assert.equal(await page.locator('#bar .usx-viz__empty').isVisible(), true);

      assert.deepEqual(
        await page.evaluate(() => {
          const { bar: chart, barHost, barOptions, mountChart } = window.fixture;
          let invalidUpdateKeptState = false;
          try {
            chart.update({ ...barOptions, title: '' });
          } catch {
            invalidUpdateKeptState =
              barHost.querySelector('.usx-viz__summary').textContent ===
              'No applications were received.';
          }
          chart.destroy();
          chart.destroy();
          const priorContent = barHost.querySelector('#host-content').textContent;
          const remounted = mountChart(barHost, barOptions);
          const chartCount = barHost.querySelectorAll('figure').length;
          remounted.destroy();
          return { invalidUpdateKeptState, priorContent, chartCount };
        }),
        {
          invalidUpdateKeptState: true,
          priorContent: 'Report period January to March',
          chartCount: 1,
        }
      );
    }
  );
}
