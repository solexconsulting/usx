import assert from 'node:assert/strict';

export async function testReflow(browserTest) {
  await browserTest(
    'overflowing plots are named keyboard scroll regions and restore focus when replaced',
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 780 });
      await page.evaluate(() => {
        const before = document.createElement('button');
        before.id = 'before-catalog';
        before.textContent = 'Before chart';
        document.querySelector('#catalog').before(before);
        window.fixture.interactive = window.fixture.showCatalogExample('annualCalendar');
      });
      const chart = page.locator('#catalog');
      const viewport = chart.getByRole('region', { name: /^Scrollable plot for / });
      await page.locator('#before-catalog').focus();
      await page.keyboard.press('Tab');
      assert.ok(await viewport.evaluate((node) => document.activeElement === node));
      assert.equal(await viewport.getAttribute('aria-hidden'), null);
      await viewport.press('ArrowRight');
      await page.waitForFunction(() => document.activeElement.scrollLeft > 0);
      await page.keyboard.press('Tab');
      assert.ok(
        await chart
          .getByRole('combobox')
          .first()
          .evaluate((node) => document.activeElement === node)
      );

      await viewport.focus();
      await page.evaluate(() => {
        const { interactive, catalogOptions } = window.fixture;
        interactive.update(catalogOptions('horizontalBar'));
      });
      assert.equal(await viewport.count(), 0);
      assert.ok(await chart.locator('summary').evaluate((node) => document.activeElement === node));
      await page.locator('#before-catalog').evaluate((node) => node.remove());
      await page.setViewportSize({ width: 950, height: 780 });
    }
  );

  await browserTest(
    'chart controls and data reflow with enlarged text and custom spacing',
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 780 });
      const styles = await page.addStyleTag({
        content: `
          html { font-size: 200% !important; }
          main > :not(#catalog) { display: none !important; }
          #catalog * {
            line-height: 1.5 !important;
            letter-spacing: .12em !important;
            word-spacing: .16em !important;
          }
          #catalog p { margin-bottom: 2em !important; }
        `,
      });
      try {
        for (const example of ['horizontalBar', 'annualCalendar', 'worldCountries']) {
          await page.evaluate((key) => window.fixture.showCatalogExample(key), example);
          const chart = page.locator('#catalog');
          await chart.locator('summary').press('Enter');
          assert.ok(await chart.getByRole('table').isVisible(), example);
          assert.ok(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            example
          );
          assert.ok(await chart.getByRole('combobox').first().isVisible(), example);
        }
      } finally {
        await styles.evaluate((node) => node.remove());
        await page.setViewportSize({ width: 950, height: 780 });
      }
    }
  );

  await browserTest(
    'SVG axes leave room for enlarged text and custom spacing',
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 780 });
      await page.evaluate(() => window.fixture.showCatalogExample('markedLine'));
      const lineChart = page.locator('#catalog .usx-viz__line-chart');
      const originalWidth = await lineChart.getAttribute('width');
      const originalHeight = Number(await lineChart.getAttribute('height'));
      const textSize = await page.addStyleTag({
        content: `
        html { font-size: 200%; }
        #catalog text { letter-spacing: .12em; word-spacing: .16em; }
      `,
      });
      try {
        await page.waitForFunction(
          (height) =>
            Number(document.querySelector('#catalog .usx-viz__line-chart').getAttribute('height')) >
            height,
          originalHeight
        );
        assert.equal(await lineChart.getAttribute('width'), originalWidth);
        for (const example of [
          'groupedVerticalBar',
          'markedLine',
          'dotPlot',
          'annotatedHeatmap',
          'calendar',
          'annualCalendar',
          'bullet',
        ]) {
          await page.evaluate((key) => window.fixture.showCatalogExample(key), example);
          const clipped = await page
            .locator('#catalog .usx-viz__plot svg text')
            .evaluateAll((labels) =>
              labels
                .filter((label) => {
                  const text = label.getBoundingClientRect();
                  const frame = label.ownerSVGElement.getBoundingClientRect();
                  return (
                    text.left < frame.left - 1 ||
                    text.right > frame.right + 1 ||
                    text.top < frame.top - 1 ||
                    text.bottom > frame.bottom + 1
                  );
                })
                .map((label) => label.textContent)
            );
          assert.deepEqual(clipped, [], example);
        }
      } finally {
        await textSize.evaluate((node) => node.remove());
        await page.setViewportSize({ width: 950, height: 780 });
      }
    }
  );
}
