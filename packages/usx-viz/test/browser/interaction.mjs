import assert from 'node:assert/strict';

export async function testInteraction(browserTest) {
  await browserTest(
    'hover and selection stay inside the original bounds of a square mark',
    async ({ page }) => {
      const host = page.locator('#catalog');
      await host.evaluate((node) => {
        node.style.setProperty('--usx-color-focus', '#a13fc5');
        window.fixture.showCatalogExample('annotatedHeatmap');
      });
      const square = host.locator('rect[data-viz-row="1"][data-viz-series="1"]');
      await square.evaluate((node) => {
        node.setAttribute('width', '20');
        node.setAttribute('height', '20');
      });
      await square.scrollIntoViewIfNeeded();
      const squareBounds = () =>
        square.evaluate((mark) => {
          const { x, y, width, height } = mark.getBBox();
          const matrix = mark.getScreenCTM();
          const topLeft = new DOMPoint(x, y).matrixTransform(matrix);
          const bottomRight = new DOMPoint(x + width, y + height).matrixTransform(matrix);
          return {
            x: topLeft.x,
            y: topLeft.y,
            width: bottomRight.x - topLeft.x,
            height: bottomRight.y - topLeft.y,
          };
        });
      const bounds = await squareBounds();
      assert.equal(bounds.width, 20);
      assert.equal(bounds.height, 20);

      const samplePixels = async () => {
        const png = await page.screenshot();
        return page.evaluate(
          async ({ data, bounds }) => {
            const image = new Image();
            image.src = 'data:image/png;base64,' + data;
            await image.decode();
            const canvas = document.createElement('canvas');
            canvas.width = image.width;
            canvas.height = image.height;
            const pixels = canvas.getContext('2d');
            pixels.drawImage(image, 0, 0);
            const y = Math.floor(bounds.y + bounds.height / 2);
            const right = bounds.x + bounds.width;
            const columns = [
              Math.floor(bounds.x) - 2,
              Math.ceil(bounds.x),
              Math.floor(bounds.x + bounds.width / 2),
              Math.floor(right) - 1,
              Math.ceil(right) + 1,
            ];
            return columns.map((x) => Array.from(pixels.getImageData(x, y, 1, 1).data).join(','));
          },
          { data: png.toString('base64'), bounds }
        );
      };

      const before = await samplePixels();
      await square.hover();
      assert.equal(await square.getAttribute('data-viz-hovered'), '');
      assert.deepEqual(await squareBounds(), bounds);
      const hovered = await samplePixels();
      assert.equal(hovered[0], before[0]);
      assert.equal(hovered[4], before[4]);
      assert.notEqual(hovered[1], before[1]);
      assert.equal(hovered[1], hovered[3]);
      assert.equal(hovered[2], before[2]);

      await square.click();
      await page.mouse.move(0, 0);
      assert.equal(await square.getAttribute('data-viz-selected'), '');
      assert.equal(await host.locator('clipPath').count(), 1);
      assert.deepEqual(await squareBounds(), bounds);
      const [outsideLeft, insideLeft, center, insideRight, outsideRight] = await samplePixels();
      assert.equal(outsideLeft, before[0]);
      assert.equal(outsideRight, before[4]);
      assert.equal(insideLeft, '161,63,197,255');
      assert.equal(insideRight, insideLeft);
      assert.equal(center, before[2]);
    }
  );

  await browserTest(
    'density curves keep their visible markers small and interactive',
    async ({ page }) => {
      const chart = page.locator('#catalog');
      for (const example of ['density', 'threeServiceDistributions']) {
        await page.evaluate((name) => window.fixture.showCatalogExample(name), example);
        const target = chart.locator('.usx-viz__observation-hit').last();
        assert.equal(await target.evaluate((node) => getComputedStyle(node).fill), 'none', example);
        const position = { x: 10, y: 4 };
        await target.hover({ position });
        const preview = await chart.locator('.usx-viz__preview').textContent();
        assert.ok(preview, example);
        const markerSize = await chart
          .locator('.usx-viz__mark[data-viz-hovered]')
          .evaluate((mark) => {
            const { width, height } = mark.getBBox();
            return Math.max(width, height);
          });
        assert.ok(markerSize < 6, `${example} marker measured ${markerSize}px`);
        await target.click({ position });
        assert.equal(await chart.getByRole('status').textContent(), preview, example);
      }
    }
  );

  await browserTest(
    'overlapping density targets select the nearest sample at narrow widths',
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 780 });
      try {
        await page.evaluate(() => window.fixture.showCatalogExample('density'));
        const chart = page.locator('#catalog');
        const preview = chart.locator('.usx-viz__preview');
        await chart.locator('.usx-viz__plot').scrollIntoViewIfNeeded();
        const center = async (row) => {
          const target = chart.locator(`path[data-viz-row="${row}"][data-viz-series="0"] + circle`);
          const { x, y, width, height } = await target.boundingBox();
          return [x + width / 2, y + height / 2];
        };
        const hovered = chart.locator('path[data-viz-hovered]');
        const [x, y] = await center(18);
        await page.mouse.move(x, y);
        assert.equal(await hovered.getAttribute('data-viz-row'), '18');
        await page.keyboard.press('Escape');
        await page.mouse.move(x + 0.25, y + 0.25);
        assert.equal(await preview.textContent(), '');

        const [nextX, nextY] = await center(19);
        await page.mouse.move(nextX, nextY);
        assert.equal(await hovered.getAttribute('data-viz-row'), '19');
        const nextReading = await preview.textContent();
        await page.mouse.click(nextX, nextY);
        assert.equal(await chart.getByRole('status').textContent(), nextReading);
        assert.equal(
          await chart.locator('path[data-viz-selected]').getAttribute('data-viz-row'),
          '19'
        );
      } finally {
        await page.setViewportSize({ width: 950, height: 780 });
      }
    }
  );

  await browserTest(
    'pointer targets cover sampled curves and honor interaction options',
    async ({ page }) => {
      await page.evaluate(() =>
        window.fixture.showCatalogExample('singleLine', { selectOnClick: false })
      );
      const chart = page.locator('#catalog');
      const observation = chart.locator('.usx-viz__observation-hit').last();
      const preview = chart.locator('.usx-viz__preview');
      const reading = chart.getByRole('status');
      const initial = await reading.textContent();
      await observation.hover();
      const hoveredReading = await preview.textContent();
      assert.notEqual(hoveredReading, initial);
      await observation.click();
      assert.equal(await reading.textContent(), initial);
      await page.mouse.move(1, 1);
      assert.equal(await preview.textContent(), '');
      await chart.getByRole('combobox', { name: 'Month' }).press('End');
      assert.equal(await reading.textContent(), hoveredReading);
      assert.equal(await preview.textContent(), '');

      await page.evaluate(() =>
        window.fixture.showCatalogExample('horizontalGroupedBar', { tooltip: false })
      );
      const target = chart.locator('rect[data-viz-row="2"][data-viz-series="1"]');
      await target.click();
      assert.equal(await preview.count(), 0);
      assert.equal(await target.getAttribute('data-viz-selected'), '');
      assert.match(await reading.textContent(), /^March\. In person\. Applications 24$/);
    }
  );
}
