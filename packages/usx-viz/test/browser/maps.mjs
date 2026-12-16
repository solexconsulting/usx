import assert from 'node:assert/strict';
import { catalogExamples } from '../../../usx-stories/src/visualizations/catalogExamples.js';
import { mapScale } from './fixture.mjs';

export async function testMaps(browserTest) {
  await browserTest(
    'hover previews leave the map clickable and the selected reading in the explorer',
    async ({ page }) => {
      await page.evaluate(() => {
        window.fixture.interactive = window.fixture.showCatalogExample('usStates');
      });
      const chart = page.locator('#catalog');
      const preview = chart.locator('.usx-viz__preview');
      const plot = chart.locator('.usx-viz__plot');
      const reading = chart.locator('.usx-viz__reading');
      const region = chart.getByRole('combobox', { name: 'Region' });
      const wisconsinIndex = catalogExamples.usStates.regions.findIndex(
        ({ label }) => label === 'Wisconsin'
      );
      const wisconsin = chart.locator(`path[data-viz-row="${wisconsinIndex}"]`);
      await page.mouse.move(1, 1);
      await wisconsin.scrollIntoViewIfNeeded();
      const plotBounds = await plot.boundingBox();
      const previewBounds = await preview.boundingBox();
      assert.equal(await preview.textContent(), '');
      assert.ok(previewBounds.y + previewBounds.height <= plotBounds.y);
      await wisconsin.hover();
      assert.equal(
        await preview.textContent(),
        'Wisconsin. Sample applications ' + catalogExamples.usStates.regions[wisconsinIndex].value
      );
      assert.deepEqual(await plot.boundingBox(), plotBounds);
      assert.deepEqual(await preview.boundingBox(), previewBounds);
      assert.match(await reading.textContent(), /^Alabama\./);

      await preview.hover();
      assert.match(await preview.textContent(), /^Wisconsin\./);
      await page.keyboard.press('Escape');
      assert.equal(await preview.textContent(), '');
      assert.deepEqual(await plot.boundingBox(), plotBounds);

      await wisconsin.click();
      assert.equal(await region.evaluate((select) => select.selectedOptions[0].text), 'Wisconsin');
      assert.equal(await wisconsin.getAttribute('data-viz-selected'), '');
      assert.match(await reading.textContent(), /^Wisconsin\./);
      assert.equal(await preview.textContent(), '');
      assert.deepEqual(
        await page.evaluate(() => window.fixture.interactive.controller.getSnapshot().selection),
        { rowKey: '55', seriesId: 'value' }
      );
      await page.mouse.move(1, 1);
      await wisconsin.hover();
      assert.match(await preview.textContent(), /^Wisconsin\./);
      await wisconsin.click();
      assert.equal(await preview.textContent(), '');
      await page.mouse.move(1, 1);
      await region.press('Home');
      assert.equal(await wisconsin.getAttribute('data-viz-selected'), null);
      assert.match(await reading.textContent(), /^Alabama\./);
      assert.equal(await preview.textContent(), '');
      assert.equal(await region.evaluate((select) => select === document.activeElement), true);

      await wisconsin.hover();
      assert.match(await preview.textContent(), /^Wisconsin\./);
      await page.evaluate(() => {
        const { interactive, catalogOptions } = window.fixture;
        interactive.update(catalogOptions('choropleth'));
      });
      assert.match(await reading.textContent(), /^Northwest\./);
      assert.doesNotMatch(await preview.textContent(), /Wisconsin/);
      await page.mouse.move(1, 1);
      assert.equal(await preview.textContent(), '');
    }
  );

  await browserTest(
    'map navigation supports keyboard controls, dragging, and region selection',
    async ({ page }) => {
      await page.evaluate(() => {
        window.fixture.interactive = window.fixture.showCatalogExample('usStates');
      });
      const chart = page.locator('#catalog');
      const controls = chart.getByRole('group', { name: 'Map navigation' });
      const zoomGroup = controls.getByRole('list', { name: 'Zoom' });
      const panGroup = controls.getByRole('list', { name: 'Pan' });
      const zoomIn = controls.getByRole('button', { name: 'Zoom in' });
      const zoomOut = controls.getByRole('button', { name: 'Zoom out' });
      const geometry = chart.locator('.usx-viz__map-geometry');
      const map = chart.locator('.usx-viz__map-interactive');
      const explorer = chart.getByRole('combobox', { name: 'Region' });

      assert.equal(await mapScale(geometry), 1);
      assert.equal(await zoomGroup.getByRole('button').count(), 2);
      assert.equal(await panGroup.getByRole('button').count(), 4);
      assert.equal(await controls.getByRole('button').count(), 6);
      assert.equal(await controls.getByRole('status').count(), 0);
      for (const [button, icon] of [
        [zoomIn, 'zoom_in'],
        [zoomOut, 'zoom_out'],
        [panGroup.getByRole('button', { name: 'Pan up' }), 'arrow_upward'],
        [panGroup.getByRole('button', { name: 'Pan down' }), 'arrow_downward'],
        [panGroup.getByRole('button', { name: 'Pan left' }), 'arrow_back'],
        [panGroup.getByRole('button', { name: 'Pan right' }), 'arrow_forward'],
      ]) {
        assert.equal(await button.evaluate((node) => node.classList.contains('usx-button')), true);
        const symbol = button.locator('svg.usa-icon.usx-icon');
        assert.equal(await symbol.getAttribute('aria-hidden'), 'true');
        assert.equal(await symbol.getAttribute('focusable'), 'false');
        assert.equal(
          await symbol.locator('use').getAttribute('href'),
          `/assets/img/sprite.svg#${icon}`
        );
        await page.waitForFunction((name) => {
          const use = document.querySelector(`#catalog use[href$="#${name}"]`);
          return use?.getBBox().width > 0;
        }, icon);
      }
      assert.equal(await zoomOut.getAttribute('aria-disabled'), 'true');
      await zoomIn.press('Enter');
      assert.equal(await mapScale(geometry), 2);
      assert.equal(await zoomIn.evaluate((node) => document.activeElement === node), true);
      const zoomed = await geometry.getAttribute('transform');

      const wisconsinIndex = catalogExamples.usStates.regions.findIndex(({ id }) => id === '55');
      const wisconsin = map.locator(`path[data-viz-row="${wisconsinIndex}"]`);
      await wisconsin.hover();
      assert.match(await chart.locator('.usx-viz__preview').textContent(), /^Wisconsin\./);
      await wisconsin.click();
      assert.equal(
        await explorer.evaluate((select) => select.selectedOptions[0].text),
        'Wisconsin'
      );
      assert.equal(await geometry.getAttribute('transform'), zoomed);

      await map.scrollIntoViewIfNeeded();
      const { x, y, width, height } = await map.boundingBox();
      await page.mouse.move(x + width / 2, y + height / 2);
      await page.mouse.down();
      await page.mouse.move(x + width / 2 + 36, y + height / 2 + 26, { steps: 4 });
      await page.mouse.up();
      const dragged = await geometry.getAttribute('transform');
      assert.notEqual(dragged, zoomed);
      assert.equal(
        await explorer.evaluate((select) => select.selectedOptions[0].text),
        'Wisconsin'
      );

      await controls.getByRole('button', { name: 'Pan right' }).press('Enter');
      assert.notEqual(await geometry.getAttribute('transform'), dragged);
      const oldWidth = await map.getAttribute('width');
      await page.setViewportSize({ width: 800, height: 780 });
      await page.waitForFunction(
        (original) =>
          document.querySelector('#catalog .usx-viz__map-interactive').getAttribute('width') !==
          original,
        oldWidth
      );
      assert.equal(await mapScale(geometry), 2);
      await page.setViewportSize({ width: 950, height: 780 });

      for (let i = 0; i < 3; i++) await zoomIn.press('Enter');
      assert.equal(await mapScale(geometry), 8);
      assert.equal(await zoomIn.getAttribute('aria-disabled'), 'true');
      for (let i = 0; i < 3; i++) await zoomOut.press('Enter');
      assert.equal(await zoomOut.getAttribute('aria-disabled'), 'true');
      assert.equal(await geometry.getAttribute('transform'), 'translate(0,0) scale(1)');
      assert.equal(
        await explorer.evaluate((select) => select.selectedOptions[0].text),
        'Wisconsin'
      );

      const violations = await chart.evaluate(async (node) =>
        (
          await window.axe.run(node, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })
        ).violations.map(({ id }) => id)
      );
      assert.deepEqual(violations, []);

      try {
        for (const width of [320, 390]) {
          await page.setViewportSize({ width, height: 780 });
          const segments = await controls.getByRole('button').evaluateAll((buttons) =>
            buttons.map((button) => {
              const { left, right, top, width, height } = button.getBoundingClientRect();
              return { left, right, top, width, height };
            })
          );
          assert.equal(segments.length, 6);
          assert.equal(new Set(segments.map(({ top }) => top)).size, 1);
          assert.ok(
            segments.every(({ width, height }) => Math.min(width, height) >= 32),
            JSON.stringify(segments)
          );
          assert.ok((await controls.boundingBox()).height < 64);
          const joined = (first, second) =>
            first.right - second.left >= 0 && first.right - second.left <= 4;
          assert.ok(joined(segments[0], segments[1]), JSON.stringify(segments));
          assert.ok(segments[1].right < segments[2].left);
          for (let i = 2; i < 5; i++) assert.ok(joined(segments[i], segments[i + 1]));
        }

        const start = await chart.evaluate((figure) => {
          figure.style.setProperty('--usx-viz-map-sticky-offset', '12px');
          figure.querySelector('details').open = true;
          window.scrollTo(0, 0);
          return figure.querySelector('.usx-viz__map-controls').getBoundingClientRect().top;
        });
        await page.evaluate((top) => window.scrollTo(0, top + 36), start);
        await page.waitForFunction(() => {
          const toolbar = document.querySelector('#catalog .usx-viz__map-controls');
          return Math.abs(toolbar.getBoundingClientRect().top - 12) < 1;
        });
        await zoomIn.press('Enter');
        assert.equal(await mapScale(geometry), 2);
        const focusEdge = await zoomIn.evaluate((button) => {
          const { outlineWidth, outlineOffset } = getComputedStyle(button, '::after');
          const width = parseFloat(outlineWidth);
          return {
            width,
            top: button.getBoundingClientRect().top - width - parseFloat(outlineOffset),
          };
        });
        assert.equal(focusEdge.width, 1);
        assert.ok(focusEdge.top >= (await controls.boundingBox()).y);
        await page.evaluate(() => {
          const area = document.querySelector('#catalog .usx-viz__visual-area');
          window.scrollTo(0, window.scrollY + area.getBoundingClientRect().bottom + 8);
        });
        assert.ok((await controls.boundingBox()).y + (await controls.boundingBox()).height < 0);
        assert.ok((await explorer.boundingBox()).y > 0);
      } finally {
        await chart.evaluate((figure) =>
          figure.style.removeProperty('--usx-viz-map-sticky-offset')
        );
        await page.setViewportSize({ width: 950, height: 780 });
      }
      await zoomIn.focus();
      await page.evaluate(() => {
        const { interactive, catalogOptions } = window.fixture;
        interactive.update({ ...catalogOptions('usStates'), panZoom: false });
      });
      assert.equal(await controls.count(), 0);
      assert.equal(
        await chart.locator('summary').evaluate((node) => node === document.activeElement),
        true
      );
      assert.equal(await explorer.locator('option:checked').textContent(), 'Wisconsin');
    }
  );

  await browserTest(
    'pinch zoom and tap selection coexist on touch maps',
    async ({ page: touch }) => {
      await touch.evaluate(() => {
        const chart = window.fixture.showCatalogExample('choropleth');
        chart.update({ ...window.fixture.catalogOptions('choropleth'), panZoom: true });
      });
      const chart = touch.locator('#catalog');
      const map = chart.locator('.usx-viz__map-interactive');
      const controls = chart.getByRole('group', { name: 'Map navigation' });
      const geometry = map.locator('.usx-viz__map-geometry');
      const zoomOut = controls.getByRole('button', { name: 'Zoom out' });
      await map.scrollIntoViewIfNeeded();
      const { x, y, width, height } = await map.boundingBox();
      const centerX = x + width / 2;
      const centerY = y + height / 2;
      const touchPoints = (offset) => [
        { x: centerX - offset, y: centerY, id: 0 },
        { x: centerX + offset, y: centerY, id: 1 },
      ];
      const cdp = await touch.context().newCDPSession(touch);
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: touchPoints(20),
      });
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: touchPoints(35),
      });
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: touchPoints(50),
      });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      const scale = await mapScale(geometry);
      assert.ok(scale > 1);
      for (let i = 0; i < Math.ceil(Math.log2(scale)); i++) await zoomOut.tap();
      assert.equal(await mapScale(geometry), 1);
      const southeast = chart.locator('path[data-viz-row="3"]');
      await southeast.tap();
      assert.equal(await southeast.getAttribute('data-viz-selected'), '');
      assert.match(
        await chart.locator('.usx-viz__reading').textContent(),
        /^Southeast\. Applications 188$/
      );
      assert.equal(await chart.locator('.usx-viz__preview').textContent(), '');
      assert.equal(await chart.locator('[data-viz-hovered]').count(), 0);
    },
    { hasTouch: true, viewport: { width: 640, height: 820 } }
  );
}
